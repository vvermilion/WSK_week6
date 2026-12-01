import {useState} from 'react';
import useForm from '../hooks/formHooks';
import {useFile} from '../hooks/apiHooks';
import {useMedia} from '../hooks/apiHooks';
import {useNavigate} from 'react-router';

const Upload = () => {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');
  const navigate = useNavigate();

  const initValues = {
    title: '',
    description: '',
  };

  const {postFile} = useFile();
  const {postMedia} = useMedia();

  const doUpload = async (inputs) => {
    setUploadError('');
    const token = localStorage.getItem('token');
    if (!token) {
      setUploadError('You must be logged in to upload a file.');
      return;
    }
    if (!file) {
      setUploadError('Choose a file to upload.');
      return;
    }

    setUploading(true);
    try {
      const fileResponse = await postFile(file, token);
      await postMedia(fileResponse.fileData.data, inputs, token);
      navigate('/');
    } catch (error) {
      setUploadError(error.message);
    } finally {
      setUploading(false);
    }
  };

  const handleFileChange = (evt) => {
    setFile(evt.target.files?.[0] ?? null);
  };

  const {handleSubmit, handleInputChange, inputs} = useForm(
    doUpload,
    initValues,
  );

  return (
    <>
      <h1>Upload</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="title">Title</label>
          <input
            name="title"
            type="text"
            id="title"
            onChange={handleInputChange}
          />
        </div>
        <div>
          <label htmlFor="description">Description</label>
          <textarea
            name="description"
            rows={5}
            id="description"
            onChange={handleInputChange}
          ></textarea>
        </div>
        <div>
          <label htmlFor="file">File</label>
          <input
            name="file"
            type="file"
            id="file"
            accept="image/*, video/*"
            onChange={handleFileChange}
          />
        </div>
        <img
          src={
            file
              ? URL.createObjectURL(file)
              : 'https://placehold.co/200?text=Choose+image'
          }
          alt="preview"
          width="200"
        />
        <button
          type="submit"
          disabled={!file || inputs.title.trim().length <= 3 || uploading}
        >
          {uploading ? 'Uploading…' : 'Upload'}
        </button>
        {uploadError && <p role="alert">{uploadError}</p>}
      </form>
    </>
  );
};

export default Upload;
