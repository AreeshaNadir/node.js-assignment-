const fs = require("fs");

function readTasks(callback) {

  fs.readFile("tasks.json", "utf8", (err, data) => {

    if (err) {
      return callback("Error reading file", null);
    }

    const tasks = JSON.parse(data || "[]");

    callback(null, tasks);
  });
}

function saveTasks(tasks, callback) {

  fs.writeFile(
    "tasks.json",
    JSON.stringify(tasks, null, 2),
    (err) => {

      if (err) {
        return callback("Error saving tasks");
      }

      callback(null);
    }
  );
}

//added hojyga task 

function addTask(taskName) {

  readTasks((err, tasks) => {

    if (err) {
      return console.log(err);
    }

    const newTask = {
      id: Date.now(),
      task: taskName
    };

    tasks.push(newTask);

    saveTasks(tasks, (err) => {

      if (err) {
        return console.log(err);
      }

      console.log("Task Added Successfully");
    });
  });
}

//hum task ko read krskty hain 

function viewTasks() {

  readTasks((err, tasks) => {

    if (err) {
      return console.log(err);
    }

    console.log("\n All Tasks:\n");

    tasks.forEach((task) => {
      console.log(`${task.id} - ${task.task}`);
    });

  });
}

//  edit krna h task ko 
function editTask(id, newTaskName) {

  readTasks((err, tasks) => {

    if (err) {
      return console.log(err);
    }

    const taskIndex = tasks.findIndex(
      (task) => task.id == id
    );

    if (taskIndex === -1) {
      return console.log("❌ Task Not Found");
    }

    tasks[taskIndex].task = newTaskName;

    saveTasks(tasks, (err) => {

      if (err) {
        return console.log(err);
      }

      console.log("✏️ Task Updated Successfully");
    });

  });
}

//delete krdengy task to yh ik k bd ik delete hojyga

function deleteTask(id) {

  readTasks((err, tasks) => {

    if (err) {
      return console.log(err);
    }

    const filteredTasks = tasks.filter(
      (task) => task.id != id
    );

    saveTasks(filteredTasks, (err) => {

      if (err) {
        return console.log(err);
      }

      console.log(" Task Deleted Successfully");
    });

  });
}


addTask("Learn Node.js");

viewTasks();

editTask(1747340000000, "Learn Express.js");

deleteTask(1747340000000);