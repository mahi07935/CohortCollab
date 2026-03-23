from googleapiclient.discovery import build
from app.config import settings
from typing import List, Dict

class YouTubeIntegration:
    def __init__(self):
        if settings.YOUTUBE_API_KEY:
            self.youtube = build('youtube', 'v3', developerKey=settings.YOUTUBE_API_KEY)
        else:
            self.youtube = None
    
    def search_educational_videos(self, topic: str, max_results: int = 5) -> List[Dict]:
        """Search for educational videos on YouTube"""
        if not self.youtube:
            return self._get_dummy_videos(topic)
            
        try:
            search_response = self.youtube.search().list(
                q=f"{topic} tutorial education",
                part='snippet',
                type='video',
                maxResults=max_results,
                videoDuration='medium',
                relevanceLanguage='en',
                order='relevance'
            ).execute()
            
            videos = []
            for item in search_response.get('items', []):
                video = {
                    'title': item['snippet']['title'],
                    'video_id': item['id']['videoId'],
                    'description': item['snippet']['description'],
                    'channel_title': item['snippet']['channelTitle'],
                    'thumbnail': item['snippet']['thumbnails']['default']['url'],
                    'url': f"https://www.youtube.com/watch?v={item['id']['videoId']}"
                }
                videos.append(video)
            
            return videos
            
        except Exception as e:
            print(f"YouTube API Error: {e}")
            return self._get_dummy_videos(topic)
    
    def _get_dummy_videos(self, topic: str) -> List[Dict]:
        """Return dummy videos when YouTube API is not available"""
        return [
            {
                'title': f'Learn {topic} - Tutorial',
                'video_id': 'dQw4w9WgXcQ',
                'description': f'Educational video about {topic}',
                'channel_title': 'Education Channel',
                'thumbnail': 'https://example.com/thumbnail.jpg',
                'url': 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
                'is_dummy': True
            }
        ]
    
    def get_videos_for_study_plan(self, topics: List[str], videos_per_topic: int = 3) -> Dict[str, List[Dict]]:
        """Get YouTube videos for multiple topics in a study plan"""
        topic_videos = {}
        
        for topic in topics:
            videos = self.search_educational_videos(topic, videos_per_topic)
            topic_videos[topic] = videos
        
        return topic_videos