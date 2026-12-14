const fs = require('fs');

function countStudents(path) {
  return new Promise((resolve, reject) => {
    fs.readFile(path, 'utf8', (error, content) => {
      if (error) {
        reject(new Error('Cannot load the database'));
        return;
      }

      const lines = content.split(/\r?\n/).filter((line) => line.trim() !== '');
      const students = lines.slice(1).map((line) => line.split(','));
      const fields = {};

      students.forEach(([firstName, , , field]) => {
        if (!fields[field]) {
          fields[field] = [];
        }
        fields[field].push(firstName);
      });

      console.log(`Number of students: ${students.length}`);
      Object.entries(fields).forEach(([field, firstNames]) => {
        console.log(`Number of students in ${field}: ${firstNames.length}. List: ${firstNames.join(', ')}`);
      });

      resolve();
    });
  });
}

module.exports = countStudents;
