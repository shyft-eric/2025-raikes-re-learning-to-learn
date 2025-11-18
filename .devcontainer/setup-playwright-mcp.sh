#!/bin/bash
set -e

echo "Setting up Playwright MCP Server..."

# Install Playwright and its dependencies
echo "Installing Playwright..."
npm install -D playwright @playwright/test

# Install Playwright browsers
echo "Installing Playwright browsers..."
npx playwright install --with-deps chromium

# Add Playwright MCP server using claude-code CLI
echo "Adding Playwright MCP server to Claude Code..."
claude mcp add playwright npx @playwright/mcp@latest

echo "✓ Playwright MCP Server setup complete!"
echo ""
echo "The Playwright MCP server is now configured and ready to use."
echo "You can use it to:"
echo "  - Test web pages"
echo "  - Take screenshots"
echo "  - Inspect page output"
echo ""
echo "Note: You may need to restart Claude Code for the MCP server to become available."
