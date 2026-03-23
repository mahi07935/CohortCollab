import google.generativeai as genai
import json
from app.config import settings
from typing import Dict, Any

class StudyPlanGenerator:
    def __init__(self):
        # Configure Gemini
        genai.configure(api_key=settings.GEMINI_API_KEY)
        self.model = genai.GenerativeModel('gemini-pro')
    
    def generate_study_plan(self, request, course_title: str) -> Dict[str, Any]:
        """Generate a custom study plan using Gemini"""
        
        prompt = self._build_prompt(request, course_title)
        
        try:
            response = self.model.generate_content(prompt)
            plan_data = self._parse_ai_response(response.text)
            return plan_data
            
        except Exception as e:
            print(f"Gemini API Error: {e}")
            # Fallback plan if AI fails
            return self._generate_fallback_plan(request, course_title)
    
    def _build_prompt(self, request, course_title: str) -> str:
        return f"""
        Create a detailed study plan for learning {course_title} with the following parameters:
        - Current Level: {request.current_level}
        - Target Level: {request.target_level}
        - Study Hours Per Week: {request.study_hours_per_week}
        - Timeline: {request.timeline_weeks} weeks
        - Additional Notes: {request.additional_notes or 'None'}
        
        Please structure the response as a JSON object with the following format:
        {{
            "plan_name": "Custom plan name",
            "overview": "Brief overview of the plan",
            "weekly_schedule": [
                {{
                    "week": 1,
                    "topics": ["topic1", "topic2"],
                    "learning_objectives": ["objective1", "objective2"],
                    "study_hours": 5,
                    "resources": ["resource1", "resource2"],
                    "assignments": ["assignment1"]
                }}
            ],
            "total_estimated_hours": 100,
            "key_milestones": [
                {{
                    "week": 4,
                    "milestone": "Complete basic concepts",
                    "assessment": "Basic concepts quiz"
                }}
            ],
            "recommended_resources": ["resource1", "resource2"]
        }}
        
        Make sure the plan is realistic for the given timeline and study hours.
        Return ONLY the JSON object, no additional text.
        """
    
    def _parse_ai_response(self, response_content: str) -> Dict[str, Any]:
        """Parse AI response and ensure it's valid JSON"""
        try:
            # Clean the response - remove markdown code blocks if present
            cleaned_content = response_content.strip()
            if cleaned_content.startswith("```json"):
                cleaned_content = cleaned_content[7:]
            if cleaned_content.endswith("```"):
                cleaned_content = cleaned_content[:-3]
            cleaned_content = cleaned_content.strip()
            
            return json.loads(cleaned_content)
        except json.JSONDecodeError as e:
            print(f"JSON parsing error: {e}")
            # If parsing fails, return a structured error
            return {
                "error": "Failed to generate study plan",
                "fallback_plan": True,
                "message": "Please try again with different parameters"
            }
    
    def _generate_fallback_plan(self, request, course_title: str) -> Dict[str, Any]:
        """Generate a basic fallback plan when AI fails"""
        return {
            "plan_name": f"Basic {course_title} Study Plan",
            "overview": f"A structured plan to progress from {request.current_level} to {request.target_level} in {course_title}",
            "weekly_schedule": [
                {
                    "week": i + 1,
                    "topics": [f"Fundamental concepts week {i + 1}"],
                    "learning_objectives": [f"Understand basic principles week {i + 1}"],
                    "study_hours": request.study_hours_per_week,
                    "resources": ["Textbook", "Online tutorials"],
                    "assignments": [f"Practice exercises week {i + 1}"]
                } for i in range(request.timeline_weeks)
            ],
            "total_estimated_hours": request.study_hours_per_week * request.timeline_weeks,
            "key_milestones": [
                {
                    "week": request.timeline_weeks // 2,
                    "milestone": "Mid-point review",
                    "assessment": "Comprehensive quiz"
                },
                {
                    "week": request.timeline_weeks,
                    "milestone": "Course completion",
                    "assessment": "Final project"
                }
            ],
            "recommended_resources": [
                "Official documentation",
                "Online course materials",
                "Practice exercises"
            ],
            "fallback_plan": True
        }