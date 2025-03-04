const mongoose = require("mongoose");
const CallTask = require("../../modles/call-task/call-task.modles");
const Customer = require("../../modles/customer/customer.modal");
const CallHistory = require("../../modles/call-task/call-history.modles");

// const getLatestCallList = async (req, res) => {
//   try {
//     const { latestStatus } = req.query;

//     let matchStage = {};

//     if (latestStatus) {
//       const statusArray = latestStatus
//         .split(",")
//         .map((status) => status.trim());
//       matchStage.latestStatus = { $in: statusArray };
//     }

//     const latestCalls = await Customer.aggregate([
//       // Lookup to join call tasks
//       {
//         $lookup: {
//           from: "call_tasks",
//           localField: "_id",
//           foreignField: "customer_id",
//           as: "callTasks",
//         },
//       },
//       // Unwind callTasks
//       {
//         $unwind: {
//           path: "$callTasks",
//           preserveNullAndEmptyArrays: true,
//         },
//       },
//       // Lookup to join call histories using call task id
//       {
//         $lookup: {
//           from: "call_histories",
//           localField: "callTasks._id",
//           foreignField: "call_task_id",
//           as: "callHistories",
//         },
//       },
//       // Unwind callHistories to get latest status per customer
//       {
//         $unwind: {
//           path: "$callHistories",
//           preserveNullAndEmptyArrays: true,
//         },
//       },
//       // Sort by callHistories createdAt to get the latest one
//       {
//         $sort: { "callHistories.createdAt": -1 },
//       },
//       // Group by customer to get only the latest call history
//       {
//         $group: {
//           _id: "$_id",
//           latestStatus: { $first: "$callHistories.status" },
//           latestCallHistory: { $first: "$callHistories" },
//           firstName: { $first: "$firstName" },
//           lastName: { $first: "$lastName" },
//           mobileNo: { $first: "$mobileNo" },
//           emailId: { $first: "$emailId" },
//           address: { $first: "$address" },
//           city: { $first: "$city" },
//           state: { $first: "$state" },
//           country: { $first: "$country" },
//           pinNo: { $first: "$pinNo" },
//           companyName: { $first: "$companyName" },
//           isActive: { $first: "$isActive" },
//         },
//       },
//       // Lookup to join city data
//       {
//         $lookup: {
//           from: "cities",
//           localField: "city",
//           foreignField: "_id",
//           as: "cityDetails",
//         },
//       },
//       // Lookup to join state data
//       {
//         $lookup: {
//           from: "states",
//           localField: "state",
//           foreignField: "_id",
//           as: "stateDetails",
//         },
//       },
//       // Lookup to join country data
//       {
//         $lookup: {
//           from: "countries",
//           localField: "country",
//           foreignField: "_id",
//           as: "countryDetails",
//         },
//       },
//       // Convert arrays to objects and extract only the name fields
//       {
//         $addFields: {
//           city: { $arrayElemAt: ["$cityDetails.name", 0] },
//           state: { $arrayElemAt: ["$stateDetails.name", 0] },
//           country: { $arrayElemAt: ["$countryDetails.name", 0] },
//         },
//       },
//       // Match filter for latestStatus if provided
//       { $match: matchStage },
//       // Project necessary fields
//       {
//         $project: {
//           "latestCallHistory.__v": 0,
//           cityDetails: 0,
//           stateDetails: 0,
//           countryDetails: 0,
//         },
//       },
//     ]);

//     res.status(200).json(latestCalls);
//   } catch (error) {
//     console.error("Error fetching call list:", error);
//     res.status(500).json({ message: "Error fetching call list", error });
//   }
// };

const getLatestCallList = async (req, res) => {
  try {
    const { latestStatus } = req.query;

    let matchStage = {};

    if (latestStatus) {
      const statusArray = latestStatus.split(",").map((status) => status.trim());
      matchStage.latestStatus = { $in: statusArray };
    }

    const latestCalls = await Customer.aggregate([
      // Sort customers by createdAt (to maintain order)
      { $sort: { createdAt: -1 } },

      // Lookup call tasks (to find assigned users)
      {
        $lookup: {
          from: "call_tasks",
          localField: "_id",
          foreignField: "customer_id",
          as: "callTasks",
        },
      },

      // Sort callTasks by assigned time (most recent first)
      {
        $addFields: {
          callTasks: {
            $sortArray: {
              input: "$callTasks",
              sortBy: { createdAt: -1 },
            },
          },
        },
      },

      // Unwind callTasks to process each assignment separately
      {
        $unwind: {
          path: "$callTasks",
          preserveNullAndEmptyArrays: true,
        },
      },

      // Lookup user details for assigned users
      {
        $lookup: {
          from: "users",
          localField: "callTasks.user_id",
          foreignField: "_id",
          as: "assignedUser",
        },
      },
      {
        $unwind: {
          path: "$assignedUser",
          preserveNullAndEmptyArrays: true,
        },
      },

      // Lookup call histories using call task ID
      {
        $lookup: {
          from: "call_histories",
          localField: "callTasks._id",
          foreignField: "call_task_id",
          as: "callHistories",
        },
      },
      {
        $unwind: {
          path: "$callHistories",
          preserveNullAndEmptyArrays: true,
        },
      },

      // Sort callHistories by createdAt (most recent first)
      { $sort: { "callHistories.createdAt": -1 } },

      // Group by customer to get the latest assigned user and previous users
      {
        $group: {
          _id: "$_id",
          createdAt: { $first: "$createdAt" },
          latestStatus: { $first: "$callHistories.status" },
          latestCallHistory: { $first: "$callHistories" },
          firstName: { $first: "$firstName" },
          lastName: { $first: "$lastName" },
          mobileNo: { $first: "$mobileNo" },
          emailId: { $first: "$emailId" },
          address: { $first: "$address" },
          city: { $first: "$city" },
          state: { $first: "$state" },
          country: { $first: "$country" },
          pinNo: { $first: "$pinNo" },
          companyName: { $first: "$companyName" },
          isActive: { $first: "$isActive" },

          // Pick the first assigned user as the latest (due to sorted callTasks)
          latestAssignedUser: {
            $first: {
              userId: "$assignedUser._id",
              userName: "$assignedUser.name",
              userEmail: "$assignedUser.email",
              assignedAt: "$callTasks.createdAt",
            },
          },

          // Store all assigned users
          previousAssignedUsers: {
            $push: {
              userId: "$assignedUser._id",
              userName: "$assignedUser.name",
              userEmail: "$assignedUser.email",
              assignedAt: "$callTasks.createdAt",
            },
          },
        },
      },

      // Lookup city, state, and country names
      {
        $lookup: {
          from: "cities",
          localField: "city",
          foreignField: "_id",
          as: "cityDetails",
        },
      },
      {
        $lookup: {
          from: "states",
          localField: "state",
          foreignField: "_id",
          as: "stateDetails",
        },
      },
      {
        $lookup: {
          from: "countries",
          localField: "country",
          foreignField: "_id",
          as: "countryDetails",
        },
      },
      {
        $addFields: {
          city: { $arrayElemAt: ["$cityDetails.name", 0] },
          state: { $arrayElemAt: ["$stateDetails.name", 0] },
          country: { $arrayElemAt: ["$countryDetails.name", 0] },
        },
      },

      { $match: matchStage },

      // Ensure customers remain sorted by creation date
      { $sort: { createdAt: -1 } },

      {
        $project: {
          "latestCallHistory.__v": 0,
          cityDetails: 0,
          stateDetails: 0,
          countryDetails: 0,
        },
      },
    ]);

    res.status(200).json(latestCalls);
  } catch (error) {
    console.error("Error fetching call list:", error);
    res.status(500).json({ message: "Error fetching call list", error });
  }
};

const getAssignedCallsByUser = async (req, res) => {
  try {
    const { userId } = req.query;

    if (!userId) {
      return res.status(400).json({ message: "User ID is required" });
    }

    const assignedCalls = await CallTask.aggregate([
      // Match tasks assigned to the given user
      {
        $match: {
          user_id: new mongoose.Types.ObjectId(userId),
          isDeleted: false, // Exclude deleted tasks
        },
      },

      // Lookup related customer details
      {
        $lookup: {
          from: "customers",
          localField: "customer_id",
          foreignField: "_id",
          as: "customer",
        },
      },
      { $unwind: "$customer" },

      // Lookup call histories to get the latest status
      {
        $lookup: {
          from: "call_histories",
          localField: "_id",
          foreignField: "call_task_id",
          as: "callHistories",
        },
      },

      // Sort callHistories by createdAt (most recent first)
      {
        $addFields: {
          latestCallHistory: { $arrayElemAt: ["$callHistories", -1] },
        },
      },

      // Filter out records where status is "completed"
      {
        $match: {
          "latestCallHistory.status": { $ne: "completed" },
        },
      },

      // Lookup user details
      {
        $lookup: {
          from: "users",
          localField: "user_id",
          foreignField: "_id",
          as: "assignedUser",
        },
      },
      { $unwind: "$assignedUser" },

      // Sort by latest assigned calls
      { $sort: { createdAt: -1 } },

      // Final projection to structure the output
      {
        $project: {
          _id: 1,
          createdAt: 1,
          comment: 1,
          isActive: 1,
          customer: {
            _id: "$customer._id",
            firstName: "$customer.firstName",
            lastName: "$customer.lastName",
            mobileNo: "$customer.mobileNo",
            emailId: "$customer.emailId",
            address: "$customer.address",
            city: "$customer.city",
            state: "$customer.state",
            country: "$customer.country",
            pinNo: "$customer.pinNo",
            companyName: "$customer.companyName",
          },
          assignedUser: {
            userId: "$assignedUser._id",
            userName: "$assignedUser.name",
            userEmail: "$assignedUser.email",
          },
          latestStatus: "$latestCallHistory.status",
        },
      },
    ]);

    if (assignedCalls.length === 0) {
      return res.status(404).json({ message: "No active assigned calls found" });
    }

    res.status(200).json(assignedCalls);
  } catch (error) {
    console.error("Error fetching assigned calls:", error);
    res.status(500).json({ message: "Error fetching assigned calls", error });
  }
};

const getAssignedTasks = async (req, res) => {
  try {
    const { userId } = req.params;

    // Define the query based on userId (if provided)
    const query = userId
      ? { user_id: userId, isDeleted: false }
      : { isDeleted: false };

    // Fetch tasks and populate customer details
    const tasks = await CallTask.find().populate(
      "customer_id",
      "firstName lastName mobileNo"
    );
    // Group tasks by user_id
    const groupedTasks = tasks.reduce((acc, task) => {
      const existingUser = acc.find(
        (item) => item.user_id === task.user_id.toString()
      );

      const customerDetails = task.customer_id
        ? {
            _id: task._id,
            customer_id: task.customer_id._id,
            name: task.customer_id.firstName + " " + task.customer_id.lastName,
            number: task.customer_id.mobileNo,
          }
        : null; // If customer_id is null, set to null

      if (existingUser) {
        existingUser["assigned_customer_details"].push(customerDetails);
      } else {
        acc.push({
          user_id: task.user_id.toString(),
          assigned_customer_details: customerDetails ? [customerDetails] : [],
        });
      }

      return acc;
    }, []);

    res.status(200).json(groupedTasks);
  } catch (error) {
    console.error("Error fetching assigned tasks:", error);
    res.status(500).json({ message: "Error fetching assigned tasks", error });
  }
};

const assignTask = async (req, res) => {
  try {
    const { user_id, customer_id } = req.body;

    const newTask = new CallTask({
      user_id,
      customer_id,
    });

    await newTask.save();
    res.status(201).json({ message: "Task assigned successfully", newTask });
  } catch (error) {
    res.status(500).json({ message: "Error assigning task", error });
  }
};

const bulkAssignTasks = async (req, res) => {
  try {
    const { assignments } = req.body;

    if (!assignments || assignments.length === 0) {
      return res.status(400).json({ message: "No assignments provided" });
    }

    let tasksToInsert = [];

    for (const assignment of assignments) {
      const { user_id, customer_ids, comment } = assignment; // Expecting an array of customer IDs

      if (
        !user_id ||
        !Array.isArray(customer_ids) ||
        customer_ids.length === 0
      ) {
        return res.status(400).json({ message: "Invalid input format" });
      }

      // Prepare call task entries
      customer_ids.forEach((customer_id) => {
        tasksToInsert.push({
          user_id,
          customer_id,
          comment,
        });
      });
    }

    // Bulk insert all call tasks
    if (tasksToInsert.length > 0) {
      await CallTask.insertMany(tasksToInsert);
      res.status(201).json({ message: "Tasks assigned successfully" });
    } else {
      res
        .status(400)
        .json({ message: "No matching customers found for assignment" });
    }
  } catch (error) {
    console.error("Error assigning tasks:", error);
    res
      .status(500)
      .json({ message: "Error assigning tasks", error: error.message });
  }
};

const submitFeedback = async (req, res) => {
  try {
    const { call_task_id, status } = req.body;

    const newHistory = new CallHistory({
      call_task_id,
      status,
    });

    await newHistory.save();
    res.status(201).json({ message: "Call feedback submitted", newHistory });
  } catch (error) {
    res.status(500).json({ message: "Error submitting feedback", error });
  }
};

module.exports = {
  assignTask,
  submitFeedback,
  bulkAssignTasks,
  getAssignedTasks,
  getLatestCallList,
  getAssignedCallsByUser
};
