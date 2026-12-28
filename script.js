document.getElementById('contact-form').addEventListener('submit', function(e) {
  e.preventDefault();
  
  const uplay = document.getElementById('uplay').value;
  const reason = document.getElementById('reason').value;
  const status = document.getElementById('form-status');

  if (reason === 'tryout') {
    status.textContent = `Tryout request received for ${uplay}. We'll message you on Discord.`;
  } else {
    status.textContent = `Scrim request received from ${uplay}. Ready to get slammed.`;
  }

  this.reset();
});
