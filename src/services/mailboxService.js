const BASE_URL = import.meta.env.VITE_API_BASE_URL;

export const getMailboxes = async () => {
  try {
    const response = await fetch(`${BASE_URL}/mailboxes`);
    if (!response.ok) throw new Error('Failed to fetch mailboxes');
    return await response.json();
  } catch (error) {
    console.error('Error fetching mailboxes:', error);
    throw error;
  }
};

export const getMailbox = async (id) => {
  try {
    const response = await fetch(`${BASE_URL}/mailboxes/${id}`);
    if (!response.ok) throw new Error('Failed to fetch mailbox');
    return await response.json();
  } catch (error) {
    console.error('Error fetching mailbox:', error);
    throw error;
  }
};

export const createMailbox = async (mailboxData) => {
  try {
    const response = await fetch(`${BASE_URL}/mailboxes`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(mailboxData),
    });
    if (!response.ok) throw new Error('Failed to create mailbox');
    return await response.json();
  } catch (error) {
    console.error('Error creating mailbox:', error);
    throw error;
  }
};
