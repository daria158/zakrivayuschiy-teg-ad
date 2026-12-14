const saveButton = document.querySelector('.save-button');
const saveDialog = document.querySelector('#save-dialog');

if (saveButton && saveDialog) {
  saveButton.addEventListener('click', () => {
    saveDialog.showModal();
  });
}