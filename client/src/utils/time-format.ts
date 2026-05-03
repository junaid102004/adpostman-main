import moment from 'moment';

export const formatMessageTime = (date: string) => {
  const messageDate = moment(date);
  const now = moment();
  const diffInMinutes = now.diff(messageDate, 'minutes');

  if (diffInMinutes < 1) {
    return "Just now";
  }

  if (diffInMinutes < 60) {
    return `${diffInMinutes}m ago`;
  }

  if (messageDate.isSame(now, 'day')) {
    return messageDate.format("h:mm A");
  }

  if (messageDate.isSame(now.clone().subtract(1, 'day'), 'day')) {
    return "Yesterday";
  }

  return messageDate.format("MMM D");
}

export const formatLastSeen = (date: string) => {
  if (!date) return "";
  return `Last seen ${moment(date).fromNow()}`;
}