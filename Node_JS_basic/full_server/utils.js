import fs from 'fs';

export default function readDatabase(filePath) {
  return new Promise((resolve, reject) => {
    fs.readFile(filePath, 'utf8', (error, content) => {
      if (error) {
        reject(error);
        return;
      }

      const lines = content.split(/\r?\n/).filter((line) => line.trim() !== '');
      const students = {};

      lines.slice(1).forEach((line) => {
        const columns = line.split(',');
        const firstName = columns[0];
        const field = columns[3];

        if (!students[field]) {
          students[field] = [];
        }
        students[field].push(firstName);
      });

      resolve(students);
    });
  });
}
