import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router';
import { Spin } from 'antd';
import { getMailbox } from '../../services/mailboxService';

const MailboxDetails = () => {
  const { mailboxId } = useParams();
  const [mailbox, setMailbox] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMailbox = async () => {
      try {
        const data = await getMailbox(mailboxId);
        setMailbox(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchMailbox();
  }, [mailboxId]);

  if (loading) return <Spin size="large" tip="Loading mailbox details..." />;
  if (error) return <p style={{ color: 'red' }}>Error: {error}</p>;
  if (!mailbox) return <p>Mailbox not found.</p>;

  return (
    <main>
      <h1>Mailbox Details</h1>
      <div style={{ textAlign: 'left', maxWidth: '400px', margin: '0 auto' }}>
        <p><strong>Box Number:</strong> {mailbox._id}</p>
        <p><strong>Box Owner:</strong> {mailbox.boxOwner}</p>
        <p><strong>Size:</strong> {mailbox.size}</p>
      </div>
      <Link to="/mailboxes">Back to Mailboxes</Link>
    </main>
  );
};

export default MailboxDetails;
