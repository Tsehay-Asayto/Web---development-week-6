
const countValueDisplay=document.getElementById('count-value');
const incrementBtn=document.getElementById('increment-btn');
const resetbtn=document.getElementById('reset-btn');

// Initialize the counter variable
let count = 0;

// Event handling for the Increment button
incrementBtn.addEventListener('click', () => {
    // Increment the counter
    count++;
    // Update the display value on the web page
    countValueDisplay.textContent=count;
});

// Event handling for the Reset button
resetbtn.addEventListener('click', () => {
    // Reset the counter
    count = 0;
    // Update the display value
    countValueDisplay.textContent = count;
});

/**
 * ========================================
 * 2. Contact Form Validation (Fully Custom)
 * ========================================
 */

const contactForm=document.getElementById('contact-form');
const usernameInput=document.getElementById('username');
const emailInput=document.getElementById('email');
const emailError=document.getElementById('email-error');
const usernameError=document.getElementById('username-error');
const formStatus=document.getElementById('form-status');

/**
 * Custom function to validate all form fields.
 * @returns {boolean} True if the form is valid, false otherwise.
 */

function validateForm(){
    let isvalid=true;
// --- Validation 1: Username Length ---

    const username=usernameInput.value.trim();
    if(username .length < 5){
        usernameError.textContent="Username must be at least 5 characters long.";
        usernameInput.classList.add('invalid');
        isvalid=false;
    }else{
        usernameError.textContent="";
         usernameInput.classList.remove('invalid');
    }
  // --- Validation 2: Email Format (contains '@') ---
    const email=emailInput.value.trim();
    if(email.indexOf('@') === -1 || email ===''){
        emailError.textContent="Please enter a valid email address (must contain @).";
        emailInput.classList.add('invalid');
        isvalid=false;
    }else{
        emailError.textContent='';
        emailInput.classList.remove('invalid');
    }
    return isvalid;
}


// Event handling for form submission
contactForm.addEventListener('submit', function(e) {
// Prevent the default HTML form submission
    e.preventDefault();
    // Run the custom validation function
    if(validateForm()){
          // Form is valid!
        formStatus.textContent='✅ Form submitted successfully! (Data: ' + usernameInput.value + ', ' + emailInput.value + ')';
        formStatus.style.color='#28a745';
    }
     // Optionally, clear the form: contactForm.reset();
else {
        // Form is invalid
        formStatus.textContent = '❌ Please correct the errors above before submitting.';
        formStatus.style.color = '#dc3545'; // Red color
    }
});

const newTaskInput = document.getElementById('new-task-input');
const addTaskBtn = document.getElementById('add-task-btn');
const taskList = document.getElementById('task-list');

// Event handling for the Add Task button
addTaskBtn.addEventListener('click', addTask);

// Also allow adding a task by pressing the Enter key in the input field


newTaskInput.addEventListener('keypress', (event) => {
    if (event.key === 'Enter') {
        addTask();
    }
});


/**
 * Function to add a new task to the To-Do list.
 */

function addTask() {
    const taskText = newTaskInput.value.trim();

    // Check if the input is not empty
    if (taskText !== '') {
        // 1. Create a new <li> element
        const listItem = document.createElement('li');
        listItem.textContent = taskText;
		
		// 2. Create a "Remove" button
        const removeBtn = document.createElement('button');
        removeBtn.textContent = 'Remove';
        removeBtn.classList.add('remove-btn');

        // 3. Add event handling to the Remove button
        // When clicked, remove its parent <li> from the list
        removeBtn.addEventListener('click', function() {
            taskList.removeChild(listItem);
        });

        // 4. Append the button to the list item
        listItem.appendChild(removeBtn);

        // 5. Append the new list item to the main <ul> element
        taskList.appendChild(listItem);

        // 6. Clear the input field for the next task
        newTaskInput.value = '';
    }
}
    