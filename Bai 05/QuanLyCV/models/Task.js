const VALID_PRIORITIES = ['low', 'medium', 'high'];
const VALID_STATUSES = ['pending', 'in-progress', 'completed'];

class Task {
  constructor({ title, description = '', dueDate = null, priority = 'medium', status = 'pending' }) {
    this.title = title.trim();
    this.description = typeof description === 'string' ? description.trim() : '';
    this.dueDate = dueDate ? new Date(dueDate) : null;
    this.priority = priority;
    this.status = status;
    this.createdAt = new Date();
    this.updatedAt = new Date();
  }

  static validateCreate(data) {
    const errors = [];

    if (!data || typeof data.title !== 'string' || data.title.trim() === '') {
      errors.push('Tiêu đề (title) là bắt buộc và không được để trống.');
    }

    if (data.description !== undefined && typeof data.description !== 'string') {
      errors.push('Mô tả (description) phải là chuỗi ký tự.');
    }

    if (data.dueDate !== undefined && data.dueDate !== null && data.dueDate !== '') {
      const parsedDate = new Date(data.dueDate);
      if (isNaN(parsedDate.getTime())) {
        errors.push('Thời hạn (dueDate) không đúng định dạng ngày hợp lệ (VD: 2026-12-31).');
      }
    }

    if (data.priority !== undefined && !VALID_PRIORITIES.includes(data.priority)) {
      errors.push(`Mức độ ưu tiên (priority) chỉ chấp nhận: ${VALID_PRIORITIES.join(', ')}.`);
    }

    if (data.status !== undefined && !VALID_STATUSES.includes(data.status)) {
      errors.push(`Trạng thái (status) chỉ chấp nhận: ${VALID_STATUSES.join(', ')}.`);
    }

    return errors;
  }

  static validateUpdate(data) {
    const errors = [];

    if (!data || Object.keys(data).length === 0) {
      errors.push('Dữ liệu cập nhật không được để trống.');
      return errors;
    }

    if (data.title !== undefined && (typeof data.title !== 'string' || data.title.trim() === '')) {
      errors.push('Tiêu đề (title) không được để trống.');
    }

    if (data.description !== undefined && typeof data.description !== 'string') {
      errors.push('Mô tả (description) phải là chuỗi ký tự.');
    }

    if (data.dueDate !== undefined && data.dueDate !== null && data.dueDate !== '') {
      const parsedDate = new Date(data.dueDate);
      if (isNaN(parsedDate.getTime())) {
        errors.push('Thời hạn (dueDate) không đúng định dạng ngày hợp lệ.');
      }
    }

    if (data.priority !== undefined && !VALID_PRIORITIES.includes(data.priority)) {
      errors.push(`Mức độ ưu tiên (priority) chỉ chấp nhận: ${VALID_PRIORITIES.join(', ')}.`);
    }

    if (data.status !== undefined && !VALID_STATUSES.includes(data.status)) {
      errors.push(`Trạng thái (status) chỉ chấp nhận: ${VALID_STATUSES.join(', ')}.`);
    }

    return errors;
  }
}

module.exports = {
  Task,
  VALID_PRIORITIES,
  VALID_STATUSES
};
