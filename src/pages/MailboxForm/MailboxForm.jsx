import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Spin } from 'antd';
import { createMailbox } from '../../services/mailboxService';

const MailboxForm = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ boxOwner: '', size: 'Small' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const newMailbox = await createMailbox(formData);
      navigate(`/mailboxes/${newMailbox._id}`);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Spin size="large" tip="Creating mailbox..." />;

  return (
    <main>
      <h1>New Mailbox</h1>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: '400px', margin: '0 auto' }}>
        <label>
          Box Owner:
          <input
            type="text"
            name="boxOwner"
            value={formData.boxOwner}
            onChange={handleChange}
            required
          />
        </label>
        <label>
          Size:
          <select name="size" value={formData.size} onChange={handleChange}>
            <option value="Small">Small</option>
            <option value="Medium">Medium</option>
            <option value="Large">Large</option>
          </select>
        </label>
        <button type="submit">Create Mailbox</button>
      </form>
    </main>
  );
};

export default MailboxForm;
