import { LinkType, MediaData, MediaError } from '../types';
import JSZip from 'jszip';

const URL_REGEX = /https?:\/\/(www\.)?instagram\.com\/[A-Za-z0-9._/%?=+-]+/;

const shortid = () => Math.random().toString(36).slice(2, 9);

/**
 * Detects the type of Instagram link.
 * In a real application, this might involve more complex logic.
 */
export const detectLinkType = (url: string): LinkType => {
  if (!URL_REGEX.test(url)) return 'unknown';
  if (url.includes('/reel/')) return 'reel';
  if (url.includes('/p/')) return 'post'; // Could also be carousel
  if (url.includes('/stories/')) return 'story';
  if (url.includes('/s/')) return 'highlight';
  // Simple check for profile URL (no specific path like /p/ or /reel/)
  const path = new URL(url).pathname.slice(1).split('/');
  if (path.length === 1 && path[0] && !['p', 'reel', 'stories', 's'].includes(path[0])) return 'profile';

  return 'post'; // Default fallback
};

/**
 * Mocks fetching media data from a backend service.
 * Simulates API calls, latency, and different response types.
 */
export const fetchMediaData = (url: string): Promise<MediaData> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const type = detectLinkType(url);

      if (type === 'unknown') {
        return reject(new Error('Invalid Instagram URL.'));
      }
      
      // Simulate a private account error
      if (url.includes('private')) {
        return reject(new Error('This account is private.'));
      }

      // Create mock data based on detected type
      const id = `mock_${Date.now()}_${Math.random()}`;
      const randomSeed = Math.floor(Math.random() * 1000);

      let mediaData: Omit<MediaData, 'id'> = {
        type: 'post',
        files: [{ 
          url: `https://picsum.photos/seed/${randomSeed}/1080/1080`, 
          type: 'jpg', 
          thumbnail: `https://picsum.photos/seed/${randomSeed}/400/400` 
        }],
        username: `user_${randomSeed}`,
        caption: `A beautiful caption for this ${type}. #instafetch #awesome`,
        timestamp: new Date().toISOString(),
        is_private: false,
      };

      switch (type) {
        case 'reel':
          mediaData.type = 'reel';
          mediaData.files = [{ 
            url: 'https://storage.googleapis.com/web-dev-assets/video-and-source-tags/chrome.mp4', // Placeholder video
            type: 'mp4',
            thumbnail: `https://picsum.photos/seed/${randomSeed}/1080/1920`
          }];
          break;
        case 'post':
           // Simulate a carousel post sometimes
          if (Math.random() > 0.5) {
            mediaData.type = 'carousel';
            mediaData.files = Array.from({ length: 3 + Math.floor(Math.random() * 3) }).map((_, i) => ({
              url: `https://picsum.photos/seed/${randomSeed + i}/1080/1080`,
              type: 'jpg',
              thumbnail: `https://picsum.photos/seed/${randomSeed + i}/400/400`
            }));
          }
          break;
        case 'profile':
            mediaData.type = 'profile';
            mediaData.caption = 'Full HD Profile Picture';
            mediaData.files = [{ 
                url: `https://picsum.photos/seed/${randomSeed}/1080/1080`, 
                type: 'jpg', 
                thumbnail: `https://picsum.photos/seed/${randomSeed}/400/400` 
            }];
            break;
        case 'story':
        case 'highlight':
            mediaData.type = type;
            mediaData.caption = `An amazing ${type}!`;
             mediaData.files = [{ 
                url: `https://picsum.photos/seed/${randomSeed}/1080/1920`, 
                type: 'jpg', 
                thumbnail: `https://picsum.photos/seed/${randomSeed}/400/800` 
            }];
            break;
        default:
          break;
      }
      
      resolve({ ...mediaData, id });
    }, 1000 + Math.random() * 1000); // Simulate network latency
  });
};

/**
 * Triggers a file download in the browser.
 */
export const downloadFile = async (fileUrl: string, fileType: 'jpg' | 'png' | 'mp4', username: string) => {
  try {
    const response = await fetch(fileUrl, { mode: 'cors' }); // Use cors for picsum.photos
    if (!response.ok) throw new Error('Network response was not ok.');
    const blob = await response.blob();
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.style.display = 'none';
    a.href = url;
    a.download = `instafetch_${username}_${shortid()}.${fileType}`;
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
    a.remove();
  } catch (error) {
    console.error('Error downloading file:', error);
    alert('Failed to download file. This may be due to browser restrictions (CORS).');
  }
};

/**
 * Fetches all files from multiple media items and downloads them as a single ZIP file.
 */
export const downloadAllAsZip = async (mediaItems: MediaData[]) => {
    const zip = new JSZip();
    
    const promises = mediaItems.flatMap(item =>
        item.files.map(async file => {
            try {
                const response = await fetch(file.url, { mode: 'cors' });
                if (!response.ok) return;
                const blob = await response.blob();
                const filename = `instafetch_${item.username}_${shortid()}.${file.type}`;
                zip.file(filename, blob);
            } catch (e) {
                console.error(`Failed to fetch ${file.url} for zipping:`, e);
            }
        })
    );

    await Promise.all(promises);

    zip.generateAsync({ type: 'blob' }).then(content => {
        const a = document.createElement('a');
        const url = URL.createObjectURL(content);
        a.href = url;
        a.download = 'instafetch_bundle.zip';
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
    });
};