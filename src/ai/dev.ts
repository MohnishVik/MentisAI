
/**
 * @fileoverview This is the development entry point for Genkit.
 * It dynamically imports all the flow files in the `src/ai/flows` directory.
 * This is used by the `genkit:dev` script in package.json to run the Genkit
 * development server.
 */

import { glob } from 'glob';
import * as path from 'path';

const flowFilePaths = glob.sync(
  path.join(__dirname, '..', 'ai', '**', '*.ts').replace(/\\/g, '/')
);

Promise.all(flowFilePaths.map((p) => import(p))).then(() => {
  console.log('All flows loaded.');
});
