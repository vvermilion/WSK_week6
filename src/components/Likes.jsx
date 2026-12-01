import PropTypes from 'prop-types';
import {useCallback, useEffect, useState} from 'react';
import {useLike} from '../hooks/apiHooks';
import {useUserContext} from '../hooks/contextHooks';

const Likes = ({mediaId}) => {
  const [likeCount, setLikeCount] = useState(0);
  const [userLike, setUserLike] = useState(null);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState(null);
  const {user} = useUserContext();
  const {postLike, deleteLike, getLikeCountByMediaId, getLikeByUser} =
    useLike();
  const token = user ? localStorage.getItem('token') : null;
  const canLike = Boolean(user && token);

  const fetchLikes = useCallback(async () => {
    const [countResponse, currentUserLike] = await Promise.all([
      getLikeCountByMediaId(mediaId),
      canLike ? getLikeByUser(mediaId, token) : Promise.resolve(null),
    ]);

    return {
      count: countResponse.count ?? 0,
      userLike: currentUserLike,
    };
  }, [canLike, getLikeByUser, getLikeCountByMediaId, mediaId, token]);

  useEffect(() => {
    let isCurrent = true;

    fetchLikes()
      .then(({count, userLike: currentUserLike}) => {
        if (isCurrent) {
          setLikeCount(count);
          setUserLike(currentUserLike);
          setError(null);
        }
      })
      .catch((fetchError) => {
        if (isCurrent) {
          setError(fetchError.message);
        }
      });

    return () => {
      isCurrent = false;
    };
  }, [fetchLikes]);

  const handleLike = async () => {
    if (!canLike || pending) {
      return;
    }

    setPending(true);
    setError(null);

    try {
      if (userLike) {
        await deleteLike(userLike.like_id, token);
      } else {
        await postLike(mediaId, token);
      }

      const {count, userLike: currentUserLike} = await fetchLikes();
      setLikeCount(count);
      setUserLike(currentUserLike);
    } catch (likeError) {
      setError(likeError.message);
    } finally {
      setPending(false);
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-3 py-3">
      <button
        className="inline-flex items-center gap-2 rounded-lg border border-[var(--accent-border)] bg-[var(--accent-bg)] px-3 py-[0.35rem] font-semibold text-[var(--accent)] hover:shadow-[var(--shadow)] disabled:cursor-not-allowed disabled:opacity-50"
        type="button"
        onClick={handleLike}
        disabled={!canLike || pending}
        aria-pressed={Boolean(userLike)}
        title={canLike ? undefined : 'Log in to like this media'}
      >
        <span aria-hidden="true">{userLike ? '♥' : '♡'}</span>
        <span>{userLike ? 'Liked' : 'Like'}</span>
      </button>
      <span>
        {likeCount} {likeCount === 1 ? 'like' : 'likes'}
      </span>
      {error && (
        <span className="text-sm text-red-600" role="alert">
          {error}
        </span>
      )}
    </div>
  );
};

Likes.propTypes = {
  mediaId: PropTypes.oneOfType([PropTypes.string, PropTypes.number])
    .isRequired,
};

export default Likes;
