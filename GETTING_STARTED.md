# Getting Started with AI Agent Coordinator

## Quick Demo

To see the system in action immediately without installing dependencies, run:

```bash
node demo.js
```

This will demonstrate:
- Creating 3 different agents (Calculator, TextProcessor, DataValidator)
- Adding custom functions to each agent
- Executing agent functions with parameters
- Agent memory system
- System statistics tracking
- MCP Server tool simulation

## Full Installation

### Prerequisites

- Node.js (version 16 or higher)
- PowerShell execution policy enabled (Windows)

### Setup Steps

1. **Enable Script Execution** (Windows only):
   ```powershell
   Set-ExecutionPolicy RemoteSigned -Scope CurrentUser
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Run the Application**:
   
   **Interactive Mode:**
   ```bash
   npm start
   ```
   
   **Load Example Agents:**
   ```bash
   npm start -- --load-examples
   ```
   
   **CLI Interface:**
   ```bash
   npm run create-agent
   ```
   
   **MCP Server Only:**
   ```bash
   npm run start-mcp
   ```

## Usage Scenarios

### Scenario 1: Quick Testing
- Run `node demo.js` to see basic functionality
- No dependencies required
- Shows core agent creation and execution

### Scenario 2: Interactive Agent Creation
- Run `npm start` and choose "🔧 Agent Management CLI"
- Use the step-by-step wizard to create custom agents
- Add functions through templates or custom code
- Test your agents in real-time

### Scenario 3: MCP Server Integration
- Run `npm start` and choose "🚀 Start MCP Server"
- Server exposes agent functions as MCP tools
- Integrate with other MCP-compatible applications
- Access via Model Context Protocol

### Scenario 4: Load Pre-built Examples
- Run `npm start -- --load-examples`
- Instantly get 3 working example agents
- Calculator, TextProcessor, and DataValidator
- Perfect for understanding the system

## Agent Function Types

When creating agents, you can choose from these function types:

1. **⚡ Simple Calculation** - Mathematical operations
2. **📝 Text Processing** - String manipulation and analysis  
3. **🌐 API Calls** - HTTP requests to external services
4. **📁 File Operations** - File system interactions
5. **🔧 Custom Code** - Your own JavaScript functions

## Key Features

✅ **Up to 5 AI Agents** - Each with unique capabilities  
✅ **User-Defined Functions** - Custom JavaScript code  
✅ **MCP Server Integration** - Automatic coordination protocol  
✅ **Inter-Agent Communication** - Message passing between agents  
✅ **Agent Memory** - Persistent storage within agents  
✅ **Real-time Monitoring** - System statistics and activity logs  
✅ **Configuration Persistence** - Agents saved and reloaded  
✅ **Interactive CLI** - User-friendly interface  

## Testing

Run the comprehensive test suite:

```bash
npm test           # Run all tests
npm test -- --demo # Run interactive demo
```

The test suite includes:
- Agent creation and function execution
- Memory system testing
- Inter-agent communication
- Error handling
- System limits enforcement
- Example agent functionality

## Troubleshooting

**PowerShell Script Execution Error:**
```powershell
Set-ExecutionPolicy RemoteSigned -Scope CurrentUser
```

**Dependencies Not Installing:**
- Check Node.js version (requires 16+)
- Run `npm cache clean --force`
- Try `npm install --verbose`

**Agent Not Creating:**
- Check if you've reached the 5-agent limit
- Verify function handlers are valid JavaScript
- Review error messages in the CLI

**MCP Server Issues:**
- Ensure no other process is using the same port
- Check that agents are loaded before starting MCP server
- Review MCP client configuration

## Architecture Overview

```
AI Agent Coordinator
├── Agent Manager (coordinates up to 5 agents)
├── MCP Server (exposes agent functions as tools)
├── CLI Interface (interactive agent creation)
├── Agent Memory System (persistent storage)
├── Inter-Agent Messaging (communication protocol)
└── Configuration Persistence (save/load agents)
```

## Next Steps

1. Start with the demo: `node demo.js`
2. Try interactive mode: `npm start`
3. Create your first custom agent
4. Experiment with inter-agent communication
5. Integrate with MCP-compatible applications

## Support

- Read the comprehensive `README.md`
- Check the test suite for examples
- Run `npm test -- --demo` for live examples
- Review agent configurations in the `agents/` directory

Happy agent building! 🤖