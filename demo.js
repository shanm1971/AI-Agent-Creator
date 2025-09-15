#!/usr/bin/env node

// Simple demo that shows the core functionality without requiring npm packages
console.log('🤖 AI Agent Coordinator - Demo');
console.log('');

// Simulate the core Agent class functionality
class SimpleAgent {
    constructor(name) {
        this.name = name;
        this.id = Math.random().toString(36).substr(2, 9);
        this.functions = new Map();
        this.memory = new Map();
        this.state = 'idle';
    }

    addFunction(name, handler) {
        this.functions.set(name, { handler, callCount: 0 });
        console.log(`✅ Added function '${name}' to agent '${this.name}'`);
    }

    async executeFunction(name, args = {}) {
        const func = this.functions.get(name);
        if (!func) {
            throw new Error(`Function '${name}' not found`);
        }

        this.state = 'executing';
        const result = func.handler(args);
        func.callCount++;
        this.state = 'idle';
        
        console.log(`⚡ Executed ${this.name}.${name}(${JSON.stringify(args)}) = ${JSON.stringify(result)}`);
        return result;
    }

    remember(key, value) {
        this.memory.set(key, value);
        console.log(`🧠 ${this.name} remembered: ${key} = ${JSON.stringify(value)}`);
    }

    recall(key) {
        return this.memory.get(key);
    }

    getStatus() {
        return {
            id: this.id,
            name: this.name,
            state: this.state,
            functionCount: this.functions.size,
            memorySize: this.memory.size
        };
    }
}

// Simulate Agent Manager
class SimpleAgentManager {
    constructor() {
        this.agents = new Map();
        this.maxAgents = 5;
    }

    createAgent(name) {
        if (this.agents.size >= this.maxAgents) {
            throw new Error('Maximum agents limit reached');
        }

        const agent = new SimpleAgent(name);
        this.agents.set(agent.id, agent);
        console.log(`🎉 Created agent '${name}' with ID: ${agent.id}`);
        return agent;
    }

    getStats() {
        const totalFunctions = Array.from(this.agents.values())
            .reduce((total, agent) => total + agent.functions.size, 0);
        
        const totalMemory = Array.from(this.agents.values())
            .reduce((total, agent) => total + agent.memory.size, 0);

        return {
            totalAgents: this.agents.size,
            maxAgents: this.maxAgents,
            totalFunctions,
            totalMemory
        };
    }

    listAgents() {
        return Array.from(this.agents.values()).map(agent => agent.getStatus());
    }
}

async function runDemo() {
    console.log('Creating Agent Manager...');
    const manager = new SimpleAgentManager();
    console.log('');

    // Create Calculator Agent
    console.log('📱 Creating Calculator Agent...');
    const calculator = manager.createAgent('Calculator');
    
    calculator.addFunction('add', (args) => {
        return { result: (args.a || 0) + (args.b || 0), operation: 'addition' };
    });
    
    calculator.addFunction('multiply', (args) => {
        return { result: (args.a || 0) * (args.b || 0), operation: 'multiplication' };
    });
    
    console.log('');

    // Create Text Processor Agent
    console.log('📝 Creating TextProcessor Agent...');
    const textProcessor = manager.createAgent('TextProcessor');
    
    textProcessor.addFunction('analyze', (args) => {
        const text = args.text || '';
        const words = text.trim().split(/\s+/).filter(w => w.length > 0);
        return {
            characterCount: text.length,
            wordCount: words.length,
            lineCount: text.split('\n').length
        };
    });
    
    textProcessor.addFunction('uppercase', (args) => {
        return { original: args.text || '', result: (args.text || '').toUpperCase() };
    });
    
    console.log('');

    // Create Data Validator Agent
    console.log('✅ Creating DataValidator Agent...');
    const validator = manager.createAgent('DataValidator');
    
    validator.addFunction('validateEmail', (args) => {
        const email = args.email || '';
        const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
        return {
            email,
            isValid,
            message: isValid ? 'Valid email' : 'Invalid email format'
        };
    });

    console.log('');

    // Demonstrate agent functionality
    console.log('🧪 Testing Agent Functions...');
    console.log('');

    // Test Calculator
    await calculator.executeFunction('add', { a: 15, b: 25 });
    await calculator.executeFunction('multiply', { a: 6, b: 7 });
    
    // Test TextProcessor
    await textProcessor.executeFunction('analyze', { text: 'Hello world! This is a test.' });
    await textProcessor.executeFunction('uppercase', { text: 'convert to uppercase' });
    
    // Test DataValidator
    await validator.executeFunction('validateEmail', { email: 'user@example.com' });
    await validator.executeFunction('validateEmail', { email: 'invalid-email' });

    console.log('');

    // Test agent memory
    console.log('🧠 Testing Agent Memory...');
    calculator.remember('lastOperation', 'multiplication');
    calculator.remember('sessionStart', new Date().toISOString());
    
    textProcessor.remember('processingCount', 2);
    textProcessor.remember('language', 'english');

    console.log('');

    // Show system statistics
    console.log('📊 System Statistics:');
    const stats = manager.getStats();
    console.log(`  • Total Agents: ${stats.totalAgents}/${stats.maxAgents}`);
    console.log(`  • Total Functions: ${stats.totalFunctions}`);
    console.log(`  • Total Memory Items: ${stats.totalMemory}`);
    console.log('');

    // Show agent details
    console.log('🤖 Agent Details:');
    const agents = manager.listAgents();
    agents.forEach((agent, index) => {
        console.log(`  ${index + 1}. ${agent.name} (ID: ${agent.id})`);
        console.log(`     State: ${agent.state}`);
        console.log(`     Functions: ${agent.functionCount}`);
        console.log(`     Memory Items: ${agent.memorySize}`);
    });

    console.log('');

    // Simulate MCP Server Tools
    console.log('🌐 Simulating MCP Server Tools:');
    console.log('Available tools would include:');
    agents.forEach(agent => {
        Array.from(manager.agents.get(agent.id).functions.keys()).forEach(funcName => {
            console.log(`  • ${agent.name}_${funcName} - Execute ${funcName} on ${agent.name}`);
        });
    });
    console.log('  • create_agent - Create new agent');
    console.log('  • list_agents - List all agents');
    console.log('  • get_system_stats - Get system statistics');
    
    console.log('');
    console.log('🎉 Demo completed successfully!');
    console.log('');
    console.log('Key Features Demonstrated:');
    console.log('✅ Agent Creation (up to 5 agents)');
    console.log('✅ User-Defined Functions');
    console.log('✅ Function Execution');
    console.log('✅ Agent Memory System');
    console.log('✅ System Statistics');
    console.log('✅ MCP Server Tool Integration');
    console.log('');
    console.log('To use the full system with dependencies:');
    console.log('1. Enable script execution: Set-ExecutionPolicy RemoteSigned');
    console.log('2. Run: npm install');
    console.log('3. Run: npm start');
}

// Run the demo
runDemo().catch(error => {
    console.error('Demo failed:', error.message);
});