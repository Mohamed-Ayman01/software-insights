# Programming Articles Website

A vanilla JavaScript website for reading programming and hardware articles with the ability to save user requirements.

## Features

- **Home Page**: Browse available articles
- **Article Pages**: Read detailed articles about software and hardware topics
- **Requirements Section**: Add and save requirements/feedback for each article
- **Data Storage**: All data is stored in `articles.json` file
- **Responsive Design**: Works on desktop and mobile devices

## Project Structure

```
software-insight/
├── index.html              # Home page
├── software-article.html   # Software article page
├── hardware-article.html   # Hardware article page
├── styles.css             # Styling
├── script.js              # Client-side JavaScript
├── server.js              # Node.js server for file operations
├── articles.json          # Data file storing articles and requirements
└── README.md             # This file
```

## Prerequisites

- Node.js (for running the server)
- Modern web browser (Chrome, Firefox, Safari, Edge)

## Installation & Setup

1. **Navigate to the project directory**:

   ```bash
   cd software-insight
   ```

2. **Install dependencies** (if needed):
   ```bash
   npm init -y  # Only if you want to create a package.json
   ```

## Running the Website

### Option 1: Using Node.js Server (Recommended)

This method allows full functionality including saving requirements to the JSON file.

1. **Start the server**:

   ```bash
   node server.js
   ```

2. **Open in browser**:
   - Navigate to `http://localhost:3000`
   - The server will start on port 3000

3. **Stop the server**:
   - Press `Ctrl+C` in the terminal

### Option 2: Using Python's Built-in Server

If you have Python installed:

```bash
# Python 3
python -m http.server 3000

# Python 2
python -m SimpleHTTPServer 3000
```

Then navigate to `http://localhost:3000`

**Note**: With Python server, requirements will be saved to browser localStorage but not persisted to the JSON file between browser sessions.

### Option 3: Direct File Access

Simply double-click `index.html` or open it in your browser.

**Note**: This method won't save requirements to the JSON file due to browser security restrictions.

## How to Use

1. **Home Page**:
   - View available articles
   - Click "Read More" to go to the article page

2. **Article Pages**:
   - Read the complete article content
   - Scroll to the bottom to find the requirements section
   - Enter your requirements or feedback in the text area
   - Click "Save Requirements" button
   - You'll see a success message confirming the save

3. **Data Persistence**:
   - When using the Node.js server, requirements are saved to `articles.json`
   - Requirements persist across browser sessions
   - Data is stored under the `"inputed-requirments"` key for each article

## Project Files Explained

### HTML Files

- **index.html**: Home page with featured articles
- **software-article.html**: Article about hardware from software perspective
- **hardware-article.html**: Article about hardware from infrastructure perspective

### JavaScript Files

- **script.js**: Handles article loading, requirements loading/saving, and UI updates
- **server.js**: Node.js server that serves files and handles JSON file write operations

### Data File

- **articles.json**: Stores article content and user requirements
  ```json
  {
    "articles": {
      "software": {
        "title": "...",
        "content": "...",
        "inputed-requirments": ""
      },
      "hardware": {
        "title": "...",
        "content": "...",
        "inputed-requirments": ""
      }
    }
  }
  ```

### Styling

- **styles.css**: Modern gradient design with responsive layout

## Features Explanation

### Multi-Page Navigation

- Sticky navigation bar with active page indicator
- Easy navigation between home and article pages

### Article Management

- Articles loaded dynamically from JSON file
- Each article has title, author, date, and content
- Beautiful article layout with metadata

### Requirements Input

- Large text area for entering requirements or feedback
- Save button with visual feedback
- Requirements stored in JSON file under `"inputed-requirments"` key
- Browser localStorage fallback for data persistence

### Responsive Design

- Mobile-friendly layout
- Adapts to different screen sizes
- Touch-friendly buttons and inputs

## Browser Compatibility

- Chrome/Chromium (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Notes

- The website uses vanilla JavaScript with no frameworks or libraries
- All data is stored in the `articles.json` file
- When using the Node.js server, requirements are saved directly to the JSON file
- Without the server, requirements are saved in browser localStorage
- The site works offline after initial load (except for saving requirements without server)

## Customization

### Adding New Articles

1. Open `articles.json`
2. Add a new entry under `articles` object:
   ```json
   "new-article": {
     "title": "Article Title",
     "author": "Author Name",
     "date": "April 25, 2024",
     "category": "Category",
     "content": "<p>Article HTML content here</p>",
     "inputed-requirments": ""
   }
   ```
3. Create corresponding HTML file (`new-article.html`) using the same structure as existing articles
4. Add link in navigation bar

### Modifying Styles

Edit `styles.css` to customize:

- Colors (currently uses purple gradient: #667eea to #764ba2)
- Fonts and sizing
- Layout and spacing
- Responsive breakpoints

## Troubleshooting

**Problem**: "Cannot save requirements"

- **Solution**: Make sure you're using the Node.js server (`node server.js`)

**Problem**: Requirements not showing on next visit

- **Solution**: Check that the Node.js server is running and check browser console for errors

**Problem**: "Port 3000 already in use"

- **Solution**: Change the PORT variable in `server.js` or kill the process using port 3000

**Problem**: CORS errors

- **Solution**: These are expected with some setups; the Node.js server handles CORS properly

## License

This project is free to use and modify.
