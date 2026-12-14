const fs = require('fs');

function countStudents(path) {
  let content;

  try {
    content = fs.readFileSync(path, 'utf8');
  } catch (error) {
    throw new Error('Cannot load the database');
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
}

module.exports = countStudents;
