import { useState, useEffect } from 'react';
import { Link } from 'react-router';
import { Spin } from 'antd';
import { getMailboxes } from '../../services/mailboxService';

const MailboxList = () => {
  const [mailboxes, setMailboxes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMailboxes = async () => {
      try {
        const data = await getMailboxes();
        setMailboxes(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchMailboxes();
  }, []);

  if (loading) return <Spin size="large" tip="Loading mailboxes..." />;
  if (error) return <p style={{ color: 'red' }}>Error: {error}</p>;

  return (
    <main>
      <h1>Mailboxes</h1>
      {mailboxes.length === 0 ? (
        <p>No mailboxes yet.</p>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {mailboxes.map((mailbox) => (
            <li key={mailbox._id} style={{ margin: '0.5rem 0' }}>
              <Link to={`/mailboxes/${mailbox._id}`}>
                Mailbox #{mailbox._id} - {mailbox.boxOwner}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
};

export default MailboxList;
