# AI Game Copyright Checker

A lightweight full-stack web application that allows users to upload game files (ZIP, RAR, or APK) and check for potential copyright issues using mock AI analysis.

## Project Overview

**Purpose**: This web app allows users to upload their game files and checks whether the assets might be copyrighted or reused from existing games.

**Tech Stack**:
- **Frontend**: Vanilla HTML, CSS, JavaScript (no frameworks)
- **Backend**: Node.js with Express, Multer, CORS
- **Font**: Google Fonts - Poppins
- **Styling**: Custom CSS with gradient backgrounds and animations

## Features

### Frontend Features
- Clean, minimal upload interface with drag-and-drop support
- File type validation (accepts only .zip, .rar, .apk files)
- Real-time display of filename and file size
- Animated progress bar during upload
- Beautiful result display with visual indicators:
  - ✅ "No copyright issues found" (80% probability)
  - ⚠️ "Possible copyrighted assets detected" (20% probability)
- "Check Another File" button to reset and upload again
- Fully responsive design for mobile and desktop
- Smooth transitions and hover effects

### Backend Features
- `/api/check` - POST endpoint for file upload and copyright checking
- `/api/health` - GET endpoint for health checks
- Multer middleware for handling file uploads
- Auto-creation of `/uploads` folder on server start
- Mock AI logic (80% pass rate, 20% flag rate)
- File type validation and size limits (100MB max)

## Project Structure

```
project/
├── public/
│   ├── index.html      # Main HTML page
│   ├── style.css       # Custom CSS styling
│   └── script.js       # Frontend JavaScript
├── uploads/            # Uploaded files storage (auto-created)
├── server.js           # Express backend server
└── package.json        # Node.js dependencies
```

## How to Run

The application runs on port 5000 and should be started with:

```bash
node server.js
```

Once running, visit `http://localhost:5000` to access the application.

## User Flow

1. User opens the app and sees the upload interface
2. User selects a game file (.zip, .rar, or .apk) or drags it into the upload area
3. File information (name and size) is displayed
4. User clicks "Check Copyright" button
5. Progress bar animates while file is uploaded and analyzed
6. Result is displayed with visual indicator
7. User can click "Check Another File" to start over

## Recent Changes

- **October 25, 2025**: Initial creation of AI Game Copyright Checker
  - Created Express backend with Multer file upload handling
  - Implemented mock AI copyright detection logic
  - Built beautiful custom HTML/CSS/JS frontend with Poppins font
  - Added drag-and-drop file upload support
  - Implemented responsive design for mobile devices
  - Added smooth animations and transitions
