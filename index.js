// const fs = require('fs');
// const path = require('path');

// /**
//  * Generates JSDoc from a JSON schema.
//  * @param {object} jsonSchema - The JSON schema object.
//  * @returns {string} - The generated JSDoc string.
//  */
// function generateJSDoc(jsonSchema) {
//   if (!jsonSchema || typeof jsonSchema !== 'object') {
//     throw new Error('Invalid JSON schema provided.');
//   }

//   const { properties, required } = jsonSchema;

//   let jsdoc = `/**\n`;

//   jsdoc += ` * @typedef {Object} GeneratedType\n`;
//   if (properties) {
//     for (const [key, value] of Object.entries(properties)) {
//       const type = Array.isArray(value.type) ? value.type.join('|') : value.type || 'any';
//       const enumValues = value.enum ? ` (Enum: ${value.enum.join(', ')})` : '';
//       const isRequired = required && required.includes(key) ? '' : '[optional] ';
//       jsdoc += ` * @property {${type}} ${key} ${isRequired}${enumValues}\n`;
//     }
//   }

//   jsdoc += ` */\n`;
//   return jsdoc;
// }

// /**
//  * Saves the generated JSDoc to a file.
//  * @param {object} jsonSchema - The JSON schema object.
//  * @param {string} outputPath - The file path where the JSDoc will be saved.
//  */
// function saveJSDocToFile(jsonSchema, outputPath) {
//   const jsdoc = generateJSDoc(jsonSchema);

//   fs.writeFile(outputPath, jsdoc, 'utf8', (err) => {
//     if (err) {
//       console.error('Error saving JSDoc to file:', err);
//       return;
//     }
//     console.log(`JSDoc saved successfully to ${outputPath}`);
//   });
// }

// // Example usage:
// /**
//  * Description placeholder
//  *
//  * @type {{ type: string; properties: { userChallengeWalletId: { type: string; }; status: { type: {}; enum: {}; }; amount: { type: {}; }; }; required: {}; }}
//  */
// const exampleSchema = {
//   type: 'object',
//   properties: {
//     userChallengeWalletId: { type: 'integer' },
//     status: {
//       type: ['string', 'null'],
//       enum: ['active', 'expired', 'forfeit', null]
//     },
//     amount: { type: ['number', 'null'] }
//   },
//   required: ['userChallengeWalletId']
// };

// const outputFilePath = path.join(__dirname, 'constraintsJsDoc.js');
// saveJSDocToFile(exampleSchema, outputFilePath);