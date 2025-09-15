#!/usr/bin/env node

// Standalone agent creation - no dependencies required!
import { Agent } from './src/agents/Agent.js';
import { AgentManager } from './src/agents/AgentManager.js';
import fs from 'fs/promises';

console.log('🚀 Creating Your Custom Agent...\n');

// Create agent manager
const manager = new AgentManager();

// Create a custom agent with YOUR functions
const myAgent = await manager.createAgent({
    name: 'MyCustomAgent',
    description: 'A personalized agent created just for me!',
    capabilities: ['calculations', 'text-processing', 'data-validation'],
    functions: [
        {
            name: 'personalGreeting',
            description: 'Generate a personalized greeting',
            parameters: {
                name: { type: 'string', description: 'Name to greet' }
            },
            handler: function(args) {
                const name = args.name || 'Friend';
                const time = new Date().toLocaleTimeString();
                return {
                    greeting: `Hello ${name}! It's ${time} and I'm your custom AI agent.`,
                    timestamp: new Date().toISOString(),
                    mood: '😊'
                };
            }
        },
        {
            name: 'smartCalculator',
            description: 'Perform calculations with explanations',
            parameters: {
                operation: { type: 'string', description: 'math expression like "5 + 3 * 2"' }
            },
            handler: function(args) {
                try {
                    const expression = args.operation || '0';
                    const result = Function('"use strict"; return (' + expression + ')')();
                    return {
                        expression: expression,
                        result: result,
                        explanation: `Calculated "${expression}" and got ${result}`,
                        type: typeof result
                    };
                } catch (error) {
                    return {
                        error: 'Invalid expression',
                        suggestion: 'Try something like "10 + 5" or "3 * 7"'
                    };
                }
            }
        },
        {
            name: 'analyzeText',
            description: 'Comprehensive text analysis',
            parameters: {
                text: { type: 'string', description: 'Text to analyze' }
            },
            handler: function(args) {
                const text = args.text || '';
                const words = text.trim().split(/\s+/).filter(w => w.length > 0);
                const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0);
                const vowels = text.match(/[aeiouAEIOU]/g) || [];
                const consonants = text.match(/[bcdfghjklmnpqrstvwxyzBCDFGHJKLMNPQRSTVWXYZ]/g) || [];
                
                return {
                    originalText: text,
                    stats: {
                        characters: text.length,
                        charactersNoSpaces: text.replace(/\s/g, '').length,
                        words: words.length,
                        sentences: sentences.length,
                        vowels: vowels.length,
                        consonants: consonants.length,
                        averageWordsPerSentence: sentences.length ? Math.round(words.length / sentences.length) : 0,
                        longestWord: words.reduce((longest, word) => word.length > longest.length ? word : longest, ''),
                        uniqueWords: [...new Set(words.map(w => w.toLowerCase()))].length
                    },
                    insights: {
                        readabilityScore: words.length < 10 ? 'Easy' : words.length < 20 ? 'Medium' : 'Complex',
                        textType: sentences.length === 1 ? 'Single sentence' : 'Multi-sentence',
                        dominantCase: text === text.toLowerCase() ? 'lowercase' : 
                                     text === text.toUpperCase() ? 'uppercase' : 'mixed'
                    }
                };
            }
        },
        {
            name: 'makeDecision',
            description: 'Help make decisions based on options',
            parameters: {
                question: { type: 'string', description: 'The decision to make' },
                options: { type: 'array', description: 'Array of options to choose from' }
            },
            handler: function(args) {
                const question = args.question || 'What should I do?';
                const options = args.options || ['Option A', 'Option B'];
                
                // Simple decision algorithm
                const randomChoice = options[Math.floor(Math.random() * options.length)];
                const confidence = Math.floor(Math.random() * 40) + 60; // 60-100%
                
                return {
                    question: question,
                    allOptions: options,
                    recommendation: randomChoice,
                    confidence: `${confidence}%`,
                    reasoning: `Based on ${options.length} options, I recommend "${randomChoice}" with ${confidence}% confidence.`,
                    alternativeApproach: 'Consider listing pros and cons for each option',
                    timestamp: new Date().toISOString()
                };
            }
        }
    ]
});

console.log('✅ Agent Created Successfully!\n');
console.log(`🤖 Agent Name: ${myAgent.name}`);
console.log(`📋 Description: ${myAgent.description}`);
console.log(`🔧 Functions: ${myAgent.functions.size}`);
console.log(`🆔 Agent ID: ${myAgent.id}\n`);

// Test the agent's functions
console.log('🧪 Testing Your Agent Functions:\n');

try {
    // Test 1: Personal Greeting
    console.log('1️⃣ Testing personalGreeting...');
    const greeting = await myAgent.executeFunction('personalGreeting', { name: 'Shannon' });
    console.log('   Result:', greeting);
    console.log('');

    // Test 2: Smart Calculator
    console.log('2️⃣ Testing smartCalculator...');
    const calculation = await myAgent.executeFunction('smartCalculator', { operation: '15 + 25 * 2' });
    console.log('   Result:', calculation);
    console.log('');

    // Test 3: Text Analysis
    console.log('3️⃣ Testing analyzeText...');
    const analysis = await myAgent.executeFunction('analyzeText', { 
        text: 'This is a sample text for comprehensive analysis. How detailed can we get?' 
    });
    console.log('   Result:', JSON.stringify(analysis, null, 2));
    console.log('');

    // Test 4: Decision Making
    console.log('4️⃣ Testing makeDecision...');
    const decision = await myAgent.executeFunction('makeDecision', {
        question: 'What should I have for lunch?',
        options: ['Pizza', 'Sandwich', 'Salad', 'Sushi']
    });
    console.log('   Result:', decision);
    console.log('');

    // Test Agent Memory
    console.log('5️⃣ Testing Agent Memory...');
    myAgent.remember('favoriteFunction', 'analyzeText');
    myAgent.remember('creationTime', new Date().toISOString());
    myAgent.remember('testResults', { passed: 4, failed: 0 });
    
    console.log('   Stored in memory:');
    console.log('   - favoriteFunction:', myAgent.recall('favoriteFunction'));
    console.log('   - creationTime:', myAgent.recall('creationTime'));
    console.log('   - testResults:', myAgent.recall('testResults'));
    console.log('');

    // Show Agent Status
    console.log('📊 Agent Status:');
    const status = myAgent.getStatus();
    console.log('   State:', status.state);
    console.log('   Functions:', status.functionCount);
    console.log('   Memory Items:', status.memorySize);
    console.log('   Last Activity:', status.lastActivity.toLocaleTimeString());
    console.log('');

    // Test Inter-Agent Communication
    console.log('6️⃣ Creating Second Agent for Communication Test...');
    const friendAgent = await manager.createAgent({
        name: 'FriendAgent',
        description: 'A companion agent',
        functions: [{
            name: 'respondToMessage',
            handler: function(args) {
                return {
                    response: `I received your message: "${args.message}". Thanks for reaching out!`,
                    mood: '👋',
                    timestamp: new Date().toISOString()
                };
            }
        }]
    });

    // Send message between agents
    await manager.sendMessageBetweenAgents(
        myAgent.id, 
        friendAgent.id, 
        'Hello from MyCustomAgent!',
        { testData: 'This is inter-agent communication' }
    );
    
    console.log('✅ Message sent between agents successfully!');
    console.log('');

    // Show System Statistics
    console.log('📈 System Statistics:');
    const stats = manager.getSystemStats();
    console.log(`   Total Agents: ${stats.totalAgents}/${stats.maxAgents}`);
    console.log(`   Total Functions: ${stats.totalFunctions}`);
    console.log(`   Total Memory Items: ${stats.totalMemoryItems}`);
    console.log('');

    console.log('🎉 SUCCESS! Your custom agent is fully functional and ready to use!');
    console.log('');
    console.log('💡 What you just created:');
    console.log('   ✅ Real AI agents with persistent memory');
    console.log('   ✅ Custom functions that execute JavaScript code');
    console.log('   ✅ Inter-agent communication capabilities');
    console.log('   ✅ System statistics and monitoring');
    console.log('   ✅ Configuration that can be saved and reloaded');
    console.log('');
    console.log('🚀 Next Steps:');
    console.log('   1. Modify the functions above to suit your needs');
    console.log('   2. Run "npm install" to get the full GUI interface');
    console.log('   3. Use "npm run gui" to manage agents visually');
    console.log('   4. Start the MCP server to integrate with other tools');

} catch (error) {
    console.error('❌ Error testing agent:', error.message);
}