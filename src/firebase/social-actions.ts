
'use client';

import { doc, updateDoc, arrayUnion, arrayRemove, Firestore } from 'firebase/firestore';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';

/**
 * Follows a user. Updates both the follower's 'following' list and the target's 'followers' list.
 * Includes the 'id' field in the payload to satisfy security rules.
 */
export function followUser(db: Firestore, currentUserId: string, targetUserId: string) {
  const currentUserRef = doc(db, 'userProfiles', currentUserId);
  const targetUserRef = doc(db, 'userProfiles', targetUserId);

  // Update current user's following list
  updateDoc(currentUserRef, {
    id: currentUserId,
    followedUserIds: arrayUnion(targetUserId)
  }).catch(err => {
    errorEmitter.emit('permission-error', new FirestorePermissionError({
      path: currentUserRef.path,
      operation: 'update',
      requestResourceData: { id: currentUserId, followedUserIds: targetUserId }
    }));
  });

  // Update target user's followers list
  updateDoc(targetUserRef, {
    id: targetUserId,
    followerUserIds: arrayUnion(currentUserId)
  }).catch(err => {
    errorEmitter.emit('permission-error', new FirestorePermissionError({
      path: targetUserRef.path,
      operation: 'update',
      requestResourceData: { id: targetUserId, followerUserIds: currentUserId }
    }));
  });
}

/**
 * Unfollows a user.
 */
export function unfollowUser(db: Firestore, currentUserId: string, targetUserId: string) {
  const currentUserRef = doc(db, 'userProfiles', currentUserId);
  const targetUserRef = doc(db, 'userProfiles', targetUserId);

  updateDoc(currentUserRef, {
    id: currentUserId,
    followedUserIds: arrayRemove(targetUserId)
  }).catch(err => {
    errorEmitter.emit('permission-error', new FirestorePermissionError({
      path: currentUserRef.path,
      operation: 'update',
      requestResourceData: { id: currentUserId, followedUserIds: 'remove' }
    }));
  });

  updateDoc(targetUserRef, {
    id: targetUserId,
    followerUserIds: arrayRemove(currentUserId)
  }).catch(err => {
    errorEmitter.emit('permission-error', new FirestorePermissionError({
      path: targetUserRef.path,
      operation: 'update',
      requestResourceData: { id: targetUserId, followerUserIds: 'remove' }
    }));
  });
}
