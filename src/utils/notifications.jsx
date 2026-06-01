// Request permission from user
export const requestNotificationPermission = async () => {
    if (!('Notification' in window)) {
      console.log('Browser does not support notifications');
      return false;
    }
  
    if (Notification.permission === 'granted') {
      return true;
    }
  
    if (Notification.permission !== 'denied') {
      const permission = await Notification.requestPermission();
      return permission === 'granted';
    }
  
    return false;
  };
  
  // Send notification
  export const sendNotification = (title, options = {}) => {
    if (Notification.permission === 'granted') {
      new Notification(title, {
        icon: '📋',
        badge: '📋',
        ...options,
      });
    }
  };
  
  // Check for overdue/upcoming tasks
  export const checkTasks = (todos) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
  
    let overdueTasks = [];
    let todayTasks = [];
    let upcomingTasks = [];
  
    todos.forEach(todo => {
      if (todo.completed || !todo.dueDate) return;
  
      const dueDate = new Date(todo.dueDate + 'T00:00:00');
      const diffTime = dueDate - today;
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
      if (diffDays < 0) {
        overdueTasks.push(todo);
      } else if (diffDays === 0) {
        todayTasks.push(todo);
      } else if (diffDays > 0 && diffDays <= 3) {
        upcomingTasks.push(todo);
      }
    });
  
    return { overdueTasks, todayTasks, upcomingTasks };
  };
  
  // Show appropriate notifications
  export const notifyTasks = (todos) => {
    const { overdueTasks, todayTasks, upcomingTasks } = checkTasks(todos);
  
    // Overdue notification
    if (overdueTasks.length > 0) {
      sendNotification(
        `⚠️ ${overdueTasks.length} Overdue Task${overdueTasks.length > 1 ? 's' : ''}!`,
        {
          body: overdueTasks.slice(0, 2).map(t => `• ${t.text}`).join('\n'),
          tag: 'overdue-tasks',
        }
      );
    }
  
    // Today notification
    if (todayTasks.length > 0) {
      sendNotification(
        `🟡 ${todayTasks.length} Task${todayTasks.length > 1 ? 's' : ''} Due Today!`,
        {
          body: todayTasks.slice(0, 2).map(t => `• ${t.text}`).join('\n'),
          tag: 'today-tasks',
        }
      );
    }
  
    // Upcoming notification
    if (upcomingTasks.length > 0) {
      sendNotification(
        `🟢 ${upcomingTasks.length} Upcoming Task${upcomingTasks.length > 1 ? 's' : ''}`,
        {
          body: upcomingTasks.slice(0, 2).map(t => `• ${t.text}`).join('\n'),
          tag: 'upcoming-tasks',
        }
      );
    }
  };