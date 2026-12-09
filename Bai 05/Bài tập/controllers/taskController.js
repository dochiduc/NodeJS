const { ObjectId } = require('mongodb');
const { connectDB } = require('../models/dbConnection');
const { Task, VALID_PRIORITIES, VALID_STATUSES } = require('../models/Task');

const COLLECTION_NAME = 'tasks';

// 1. GET /api/tasks (Hỗ trợ lọc ?status=... & ?priority=...)
exports.getAllTasks = async (req, res) => {
  try {
    const { status, priority } = req.query;
    const filter = {};

    if (status !== undefined) {
      if (!VALID_STATUSES.includes(status)) {
        return res.status(400).json({
          success: false,
          message: `Tham số status không hợp lệ. Giá trị hợp lệ: ${VALID_STATUSES.join(', ')}`
        });
      }
      filter.status = status;
    }

    if (priority !== undefined) {
      if (!VALID_PRIORITIES.includes(priority)) {
        return res.status(400).json({
          success: false,
          message: `Tham số priority không hợp lệ. Giá trị hợp lệ: ${VALID_PRIORITIES.join(', ')}`
        });
      }
      filter.priority = priority;
    }

    const db = await connectDB();
    const tasks = await db.collection(COLLECTION_NAME).find(filter).sort({ createdAt: -1 }).toArray();

    return res.status(200).json({
      success: true,
      count: tasks.length,
      data: tasks
    });
  } catch (error) {
    console.error('Lỗi getAllTasks:', error);
    return res.status(500).json({
      success: false,
      message: 'Lỗi máy chủ nội bộ khi lấy danh sách công việc.'
    });
  }
};

// 2. GET /api/tasks/:id (Xem chi tiết công việc)
exports.getTaskById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'ID công việc không đúng định dạng ObjectId.'
      });
    }

    const db = await connectDB();
    const task = await db.collection(COLLECTION_NAME).findOne({ _id: new ObjectId(id) });

    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy công việc với ID đã cung cấp.'
      });
    }

    return res.status(200).json({
      success: true,
      data: task
    });
  } catch (error) {
    console.error('Lỗi getTaskById:', error);
    return res.status(500).json({
      success: false,
      message: 'Lỗi máy chủ nội bộ khi xem chi tiết công việc.'
    });
  }
};

// 3. POST /api/tasks (Thêm công việc mới)
exports.createTask = async (req, res) => {
  try {
    const errors = Task.validateCreate(req.body);
    if (errors.length > 0) {
      return res.status(400).json({
        success: false,
        message: 'Dữ liệu đầu vào không hợp lệ.',
        errors
      });
    }

    const newTask = new Task(req.body);
    const db = await connectDB();
    const result = await db.collection(COLLECTION_NAME).insertOne(newTask);

    return res.status(201).json({
      success: true,
      message: 'Thêm công việc mới thành công.',
      data: {
        _id: result.insertedId,
        ...newTask
      }
    });
  } catch (error) {
    console.error('Lỗi createTask:', error);
    return res.status(500).json({
      success: false,
      message: 'Lỗi máy chủ nội bộ khi thêm công việc.'
    });
  }
};

// 4. PUT /api/tasks/:id (Cập nhật công việc)
exports.updateTask = async (req, res) => {
  try {
    const { id } = req.params;

    if (!ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'ID công việc không đúng định dạng ObjectId.'
      });
    }

    const errors = Task.validateUpdate(req.body);
    if (errors.length > 0) {
      return res.status(400).json({
        success: false,
        message: 'Dữ liệu cập nhật không hợp lệ.',
        errors
      });
    }

    const updateFields = { updatedAt: new Date() };
    if (req.body.title !== undefined) updateFields.title = req.body.title.trim();
    if (req.body.description !== undefined) updateFields.description = req.body.description.trim();
    if (req.body.dueDate !== undefined) {
      updateFields.dueDate = req.body.dueDate ? new Date(req.body.dueDate) : null;
    }
    if (req.body.priority !== undefined) updateFields.priority = req.body.priority;
    if (req.body.status !== undefined) updateFields.status = req.body.status;

    const db = await connectDB();
    const updatedTask = await db.collection(COLLECTION_NAME).findOneAndUpdate(
      { _id: new ObjectId(id) },
      { $set: updateFields },
      { returnDocument: 'after' }
    );

    if (!updatedTask) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy công việc cần cập nhật.'
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Cập nhật công việc thành công.',
      data: updatedTask
    });
  } catch (error) {
    console.error('Lỗi updateTask:', error);
    return res.status(500).json({
      success: false,
      message: 'Lỗi máy chủ nội bộ khi cập nhật công việc.'
    });
  }
};

// 5. DELETE /api/tasks/:id (Xóa công việc)
exports.deleteTask = async (req, res) => {
  try {
    const { id } = req.params;

    if (!ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'ID công việc không đúng định dạng ObjectId.'
      });
    }

    const db = await connectDB();
    const result = await db.collection(COLLECTION_NAME).deleteOne({ _id: new ObjectId(id) });

    if (result.deletedCount === 0) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy công việc cần xóa.'
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Xóa công việc thành công.'
    });
  } catch (error) {
    console.error('Lỗi deleteTask:', error);
    return res.status(500).json({
      success: false,
      message: 'Lỗi máy chủ nội bộ khi xóa công việc.'
    });
  }
};
