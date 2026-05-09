#!/usr/bin/env python3
"""
Simple HTTP Server for Car Rental System Frontend
Serves static files from the frontend directory
"""

import http.server
import socketserver
import os
from pathlib import Path

PORT = 8000
FRONTEND_DIR = Path(__file__).parent.absolute()

class MyHTTPRequestHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(FRONTEND_DIR), **kwargs)
    
    def end_headers(self):
        # Add headers to prevent caching issues
        self.send_header('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0')
        return super().end_headers()

if __name__ == '__main__':
    os.chdir(FRONTEND_DIR)
    
    with socketserver.TCPServer(("", PORT), MyHTTPRequestHandler) as httpd:
        print(f"""
╔═══════════════════════════════════════════════════════════════╗
║   Car Rental System - Frontend Server                         ║
╚═══════════════════════════════════════════════════════════════╝

✅ Frontend Server Running on: http://localhost:{PORT}

📝 Open your browser and visit:
   http://localhost:{PORT}

🔌 Backend API URL configured to: http://localhost:8080/api

⚠️  Make sure the backend (Java) server is running on port 8080!

Press CTRL+C to stop the server
        """)
        httpd.serve_forever()
