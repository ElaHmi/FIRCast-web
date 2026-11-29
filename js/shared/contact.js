// Let visitors review the message in their own email app before sending.
document.querySelector('.contact-form').addEventListener('submit', function (event) {
  event.preventDefault();
  const subject = encodeURIComponent('FIRCast · ' + this.elements.topic.value);
  const body = encodeURIComponent(this.elements.message.value.trim());
  window.location.href = 'mailto:help@fircast.com?subject=' + subject + '&body=' + body;
});
