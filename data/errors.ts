export interface ErrorLog {
  code: string
  title: string
  description: string
}

export const errorLogs: ErrorLog[] = [
  {
    code: "ERROR 404",
    title: "Motivation Not Found",
    description: "The requested resource 'motivation' could not be located on this server. Try again after coffee."
  },
  {
    code: "ERROR 503",
    title: "Brain Currently Buffering",
    description: "The system is processing too many thoughts simultaneously. Please hold. Or don't. The brain will get back to you eventually."
  },
  {
    code: "ERROR 302",
    title: "Conversation Redirected",
    description: "The topic has been permanently moved to an unrelated subject. Update your expectations accordingly."
  },
  {
    code: "ERROR 418",
    title: "User is a Teapot",
    description: "The system has identified the user as a teapot. This is not a bug. This is a feature. The teapot is cute."
  },
  {
    code: "ERROR 429",
    title: "Too Many Thoughts",
    description: "User has exceeded the maximum allowed number of simultaneous thoughts. Please offload some onto paper."
  },
  {
    code: "ERROR 401",
    title: "Authorization Failed",
    description: "User is not authorized to access 'motivation' or 'willpower' at this time. Subscription may have expired."
  },
  {
    code: "ERROR 500",
    title: "Emotional Overload",
    description: "Internal server error in the feelings department. A hug has been automatically requested on your behalf."
  },
  {
    code: "WARNING 101",
    title: "Sarcasm Levels Critical",
    description: "Sarcasm output has exceeded recommended levels. Proceed with caution. Nearby individuals may be affected."
  },
  {
    code: "ERROR 408",
    title: "Request Timeout",
    description: "The system took too long to respond because it was overthinking. Please try again when the brain is ready."
  },
  {
    code: "ERROR 410",
    title: "Spoon Gone",
    description: "The spoon has left the building. It is not coming back. You will need to retrieve a new spoon from the drawer."
  },
  {
    code: "INFO 007",
    title: "Random Fact Loaded",
    description: "Did you know? The user once spent 45 minutes researching something they will never use. This happens regularly."
  },
  {
    code: "ERROR 418.1",
    title: "Teapot is Now Empty",
    description: "Secondary teapot error. The user has been identified as an empty teapot. Refill recommended."
  },
  {
    code: "ERROR 204",
    title: "No Content",
    description: "The request was successful but there is nothing to say. User has achieved a rare moment of mental silence."
  },
  {
    code: "WARNING 404.1",
    title: "Snacks Not Found",
    description: "Critical error. The snack drawer has been depleted. Emergency snack procurement recommended immediately."
  },
  {
    code: "ERROR 413",
    title: "Playlist Too Large",
    description: "The current playlist contains too many songs. User will skip 80% of them anyway. Consider curating."
  },
  {
    code: "ERROR 451",
    title: "Unavailable for Legal Reasons",
    description: "This thought has been blocked due to 'it's 3 AM and this is a bad idea.' System is protecting the user from themselves."
  },
  {
    code: "INFO 042",
    title: "Life Update Available",
    description: "A new version of 'your life' is available. Would you like to install? Note: this may require rest and hydration."
  },
  {
    code: "WARNING 202",
    title: "Accepted: Tomorrow",
    description: "The task has been accepted and will be handled tomorrow. Tomorrow has a high probability of becoming 'next week.'"
  },
  {
    code: "ERROR 507",
    title: "Insufficient Storage",
    description: "Brain storage is full. Cannot store additional phone numbers, birthdays, or where the keys were placed."
  },
  {
    code: "ERROR 999",
    title: "Critical: Cute Overload",
    description: "System has encountered an overwhelming amount of cuteness. Shutdown imminent. User is too powerful."
  },
]
