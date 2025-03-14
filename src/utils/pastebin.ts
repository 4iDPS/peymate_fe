import fetch from 'isomorphic-fetch';

// Note: In production, this should be in an environment variable
const PASTEBIN_API_URL = 'https://pastebin.com/api';
const DEV_KEY = process.env.PASTEBIN_DEV_KEY;

export async function getPastebinContent(pastebinUrl: string): Promise<string> {
  try {
    // Extract paste key from URL
    const pasteKey = pastebinUrl.split('/').pop();

    if (!pasteKey) {
      throw new Error('Invalid Pastebin URL');
    }

    const formData = new FormData();
    formData.append('api_dev_key', DEV_KEY ?? '');
    formData.append('api_option', 'show_paste');
    formData.append('api_paste_key', pasteKey);

    const response = await fetch(`${PASTEBIN_API_URL}/api_raw.php`, {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const content = await response.text();

    if (content.includes('Bad API request')) {
      throw new Error('Failed to fetch Pastebin content: ' + content);
    }

    return content;
  } catch (error) {
    console.error('Error fetching Pastebin content:', error);
    throw error;
  }
}
