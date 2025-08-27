function navigateEdit(id) {
  window.location.href = 'edit.html?id=' + id;
}

function deleteEntry(id) {
  if (confirm('Are you sure you want to delete this entry?')) {
    alert('Entry with ID ' + id + ' deleted.');
    
  }
}

function navigateNewDetail() {
  window.location.href = 'newdetail.html';
}
