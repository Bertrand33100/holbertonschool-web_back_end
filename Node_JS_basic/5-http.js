const fs = require('fs');
const http = require('http');

function sendPlainText(response, statusCode, content) {
  response.writeHead(statusCode, { 'Content-Type': 'text/plain' });
  response.end(content);
}

function formatStudents(content) {
  const lines = content.split(/\r?\n/).filter((line) => line.trim() !== '');
  const students = lines.slice(1).map((line) => line.split(','));
  const fields = {};

  students.forEach(([firstName, , , field]) => {
    if (!fields[field]) {
      fields[field] = [];
    }
    fields[field].push(firstName);
  });

  const output = [`Number of students: ${students.length}`];
  Object.entries(fields).forEach(([field, firstNames]) => {
    output.push(`Number of students in ${field}: ${firstNames.length}. List: ${firstNames.join(', ')}`);
  });

  return output.join('\n');
}

const app = http.createServer((request, response) => {
  const path = request.url.split('?')[0];

  if (path === '/') {
    sendPlainText(response, 200, 'Hello Holberton School!');
    return;
  }

  if (path === '/students') {
    const databasePath = process.argv[2];
    const heading = 'This is the list of our students';

    if (!databasePath) {
      sendPlainText(response, 500, `${heading}\nCannot load the database`);
      return;
    }

    fs.readFile(databasePath, 'utf8', (error, content) => {
      if (error) {
        sendPlainText(response, 500, `${heading}\nCannot load the database`);
        return;
      }

      sendPlainText(response, 200, `${heading}\n${formatStudents(content)}`);
    });
    return;
  }

  sendPlainText(response, 404, 'Not Found');
});

app.listen(1245);

module.exports = app;
