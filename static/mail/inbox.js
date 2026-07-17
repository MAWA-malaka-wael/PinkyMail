document.addEventListener('DOMContentLoaded', function() {
  document.querySelector('#inbox').addEventListener('click', () => load_mailbox('inbox'));
  document.querySelector('#sent').addEventListener('click', () => load_mailbox('sent'));
  document.querySelector('#archived').addEventListener('click', () => load_mailbox('archive'));
  document.querySelector('#compose').addEventListener('click', compose_email);

  load_mailbox('inbox');
});

function compose_email() {
  document.querySelector('#emails-view').style.display = 'none';
  document.querySelector('#compose-view').style.display = 'block';

  document.querySelector('#compose-recipients').value = '';
  document.querySelector('#compose-subject').value = '';
  document.querySelector('#compose-body').value = '';

  document.querySelector('#compose-form').addEventListener('submit', function(event) {
    event.preventDefault();

    const recipients = document.querySelector('#compose-recipients').value;
    const subject = document.querySelector('#compose-subject').value;
    const body = document.querySelector('#compose-body').value;

    fetch('/emails', {
      method: 'POST',
      body: JSON.stringify({ recipients: recipients, subject: subject, body: body })
    })
    .then(response => response.json())
    .then(result => {
      load_mailbox('sent');
    });
  });
}

function load_mailbox(mailbox) {
  document.querySelector('#emails-view').style.display = 'block';
  document.querySelector('#compose-view').style.display = 'none';

  document.querySelector('#emails-view').innerHTML = `<h3>${mailbox.charAt(0).toUpperCase() + mailbox.slice(1)}</h3>`;

  fetch(`/emails/${mailbox}`)
  .then(response => response.json())
  .then(emails => {
    emails.forEach(email => {
      const emailDiv = document.createElement('div');
      emailDiv.style.border = '1px solid black';
      emailDiv.style.padding = '10px';
      emailDiv.style.margin = '5px';
      emailDiv.style.cursor = 'pointer';
      emailDiv.style.backgroundColor = email.read ? 'lightgray' : 'white';
      emailDiv.innerHTML = `<b>From:</b> ${email.sender} | <b>Subject:</b> ${email.subject} | <b>Time:</b> ${email.timestamp}`;
      emailDiv.addEventListener('click', () => view_email(email.id));
      document.querySelector('#emails-view').append(emailDiv);
    });
    function view_email(email_id) {

  // Hide inbox and compose views, since we're showing one single email now
  document.querySelector('#emails-view').style.display = 'none';
  document.querySelector('#compose-view').style.display = 'none';

  // Ask the server for this ONE specific email using its id number
  fetch(`/emails/${email_id}`)
  .then(response => response.json())
  .then(email => {

    // Build the HTML to display: sender, recipients, subject, timestamp, body
    document.querySelector('#emails-view').innerHTML = `
      <h3>${email.subject}</h3>
      <p><b>From:</b> ${email.sender}</p>
      <p><b>To:</b> ${email.recipients}</p>
      <p><b>Time:</b> ${email.timestamp}</p>
      <hr>
      <p>${email.body}</p>
      <button id="archive-btn">${email.archived ? 'Unarchive' : 'Archive'}</button>
      <button id="reply-btn">Reply</button>
    `;
    document.querySelector('#archive-btn').addEventListener('click', () => {
  fetch(`/emails/${email_id}`, { 
    method: 'PUT', 
    body: JSON.stringify({ archived: !email.archived }) 
  });
  load_mailbox('inbox');
});
document.querySelector('#reply-btn').addEventListener('click', () => {
  compose_email();

  document.querySelector('#compose-recipients').value = email.sender;

  if (email.subject.startsWith('Re: ')) {
    document.querySelector('#compose-subject').value = email.subject;
  } else {
    document.querySelector('#compose-subject').value = `Re: ${email.subject}`;
  }

  document.querySelector('#compose-body').value = `On ${email.timestamp} ${email.sender} wrote: ${email.body}\n\n`;
});

    // Show the emails-view area again now that it has content
    document.querySelector('#emails-view').style.display = 'block';

    // Mark this email as read, since the user just opened it
    // PUT request means "update" — we're updating the 'read' field to true
    fetch(`/emails/${email_id}`, {
      method: 'PUT',
      body: JSON.stringify({ read: true })
    });
  });
}
  });
}