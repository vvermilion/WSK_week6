import PropTypes from 'prop-types';
import {Link} from 'react-router';
import {useUserContext} from '../hooks/contextHooks';

const actionButtonClasses =
  'inline-flex items-center rounded-lg border border-[var(--accent-border)] bg-[var(--accent-bg)] px-3 py-[0.35rem] text-[0.9rem] font-semibold text-[var(--accent)] no-underline hover:shadow-[var(--shadow)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]';

const MediaRow = (props) => {
  const {item, setItem} = props;
  const {user} = useUserContext();
  const isOwner =
    user?.user_id !== undefined &&
    user?.user_id !== null &&
    String(user.user_id) === String(item.user_id);
  const isAdmin = user?.level_name?.toLowerCase() === 'admin';
  const canManage = Boolean(user && (isOwner || isAdmin));

  return (
    <tr className="media-row" key={item.media_id} onClick={() => setItem(item)}>
      <td>
        <img src={item.thumbnail} alt={item.title}></img>
      </td>
      <td>{item.title}</td>
      <td>{item.description}</td>
      <td>{item.username}</td>
      <td className="media-date">
        {new Date(item.created_at).toLocaleString('fi-FI')}
      </td>
      <td>{item.filesize}</td>
      <td className="media-type">{item.media_type}</td>
      <td>
        <div className="flex flex-wrap gap-2">
          <Link
            className={actionButtonClasses}
            to="/single"
            state={item}
            onClick={(event) => {
              event.stopPropagation();
              setItem(item);
            }}
          >
            Show
          </Link>
          {canManage && (
            <>
              <button
                className={actionButtonClasses}
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  console.log('modify', item);
                }}
              >
                Modify
              </button>
              <button
                className={actionButtonClasses}
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  console.log('delete', item);
                }}
              >
                Delete
              </button>
            </>
          )}
        </div>
      </td>
    </tr>
  );
};
MediaRow.propTypes = {
  item: PropTypes.shape({
    media_id: PropTypes.oneOfType([PropTypes.string, PropTypes.number])
      .isRequired,
    user_id: PropTypes.oneOfType([PropTypes.string, PropTypes.number])
      .isRequired,
    thumbnail: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    filesize: PropTypes.number.isRequired,
    media_type: PropTypes.string.isRequired,
    created_at: PropTypes.string.isRequired,
  }).isRequired,
  setItem: PropTypes.func.isRequired,
};

export default MediaRow;
