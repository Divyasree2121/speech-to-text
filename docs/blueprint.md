# **App Name**: Audio Insights

## Core Features:

- Audio Upload & Transcription: Upload audio files (mp3, wav) and automatically convert them to text using Whisper.
- Text Summarization: Generate concise summaries of transcribed text using the Hugging Face Transformers library with a pre-trained BART model.
- Question Answering: Enable users to ask questions about the audio content and receive answers extracted from the transcribed text using a BERT-based model.
- Summary Display: Display the generated summary and allow users to copy/paste.
- Question Input: Provide a user-friendly interface for users to input questions related to the transcribed audio.
- Answer Highlighting: Highlight the section in the text that responds to the question. Use LLM tool to assist in deciding the amount of context around the answer.

## Style Guidelines:

- Primary color: Deep indigo (#3F51B5) to evoke a sense of intelligence and focus.
- Background color: Light lavender (#E8EAF6) to create a calm, uncluttered feel.
- Accent color: Vibrant cyan (#00BCD4) to draw attention to interactive elements.
- Body text: 'Inter', a grotesque-style sans-serif.
- Headline text: 'Space Grotesk', a sans-serif (use 'Inter' for body).
- Code font: 'Source Code Pro' for displaying code snippets.
- Use clean, line-based icons to represent different audio formats and functions.
- Maintain a clear and simple layout, emphasizing readability and ease of use.
- Use subtle animations (e.g., loading indicators) to provide feedback during audio processing.