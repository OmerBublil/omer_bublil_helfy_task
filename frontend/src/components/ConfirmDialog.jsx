import Modal from './Modal';

function ConfirmDialog({ taskTitle, onConfirm, onCancel }) {
  return (
    <Modal title="Delete task?" onClose={onCancel}>
      <p className="confirm-message">
        Are you sure you want to delete "{taskTitle}"? This can't be undone.
      </p>
      <div className="form-actions">
        <button className="btn btn-ghost" onClick={onCancel}>
          Cancel
        </button>
        <button className="btn btn-danger" onClick={onConfirm}>
          Delete
        </button>
      </div>
    </Modal>
  );
}

export default ConfirmDialog;
