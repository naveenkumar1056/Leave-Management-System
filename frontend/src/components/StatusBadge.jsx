function StatusBadge({ status }) {
  const getClassName = () => {
    switch (status) {
      case 'PENDING':
        return 'badge badge-pending';
      case 'APPROVED':
        return 'badge badge-approved';
      case 'REJECTED':
        return 'badge badge-rejected';
      default:
        return 'badge';
    }
  };

  return <span className={getClassName()}>{status}</span>;
}

export default StatusBadge;
