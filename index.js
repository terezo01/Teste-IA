import { GoogleGenerativeAI, HarmCategory, HarmBlockThreshold } from "@google/generative-ai";

import chalk from "chalk";

import ora from "ora";

import prompt from "prompt-sync";

const promptSync = prompt()

const MODEL_NAME = "gemini-2.0-flash"

const API_KEY =  "AIzaSyBmoLWI2ytnRX-UrbWOt6Jup9JV2ZEAMcc"

const GENERATION_CONFIG = {
    temperature: 0.9,
    topK: 1,
    topP: 1,
    maxOutputTokens: 2048
}

const SAFETY_SETTINGS = [{
    category: HarmCategory.HARM_CATEGORY_HARASSMENT,
    threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE
    }
]

async function runChat() {
    const spinner = ora("Inicializando chat").start();

    try {
        const genAi = new GoogleGenerativeAI(API_KEY)

        const model = genAi.getGenerativeModel({
            model: MODEL_NAME
        })

        const chat = model.startChat({
            generationConfig: GENERATION_CONFIG,
            history: []
        })

        spinner.stop()

        while(true){

            const userInput = promptSync(chalk.green("Você: "))

            if(userInput.toLowerCase() === "exit"){
                console.log(chalk.yellow("Até breve!"))
                process.exit(0);
            }
            
            const result = await chat.sendMessage(userInput)
            
            if(result.error){
                console.error(chalk.red("AI Erro:"), result.error.message)
                continue;
            }

            const response = result.response.text()

            console.log(chalk.blue("AI:"), response);
            
        }
    } catch (error) {
        spinner.stop()
        console.error(chalk.red("Erro encontrado:"), error.message)
        process.exit(1)
    
    }
}

runChat()