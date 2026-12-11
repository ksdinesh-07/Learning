import order from '../models/order.js';

export const get_dashboard_metrics = async (req, res) => {
  try {
    const metric = req.query.metric || 'total_amount';
    const aggregation = req.query.aggregation || 'sum';
    const timeFilter = req.query.time || 'All time';
    
    const xAxis = req.query.x_axis || 'createdAt'; 
    const yAxis = req.query.y_axis || 'total_amount';
    const pieField = req.query.chart_data || 'status'; 
    const groupBy = req.query.group_by || 'month'; // NEW: Get group_by from frontend

    // date Filter Logic
    let dateMatch = {};
    const now = new Date();
    
    if (timeFilter === 'Today') {
      const startOfToday = new Date(now.setHours(0, 0, 0, 0));
      dateMatch = { $expr: { $gte: [{ $toDate: "$createdAt" }, startOfToday] } };
    } else if (timeFilter === 'Last 7 Days') {
      const last7 = new Date();
      last7.setDate(last7.getDate() - 7);
      dateMatch = { $expr: { $gte: [{ $toDate: "$createdAt" }, last7] } };
    } else if (timeFilter === 'Last 30 Days') {
      const last30 = new Date();
      last30.setDate(last30.getDate() - 30);
      dateMatch = { $expr: { $gte: [{ $toDate: "$createdAt" }, last30] } };
    } else if (timeFilter === 'Last 3 Months') { 
      const last3Months = new Date();
      last3Months.setMonth(last3Months.getMonth() - 3);
      dateMatch = { $expr: { $gte: [{ $toDate: "$createdAt" }, last3Months] } };
    } else if (timeFilter === 'Last 90 Days') {
      const last90 = new Date();
      last90.setDate(last90.getDate() - 90);
      dateMatch = { $expr: { $gte: [{ $toDate: "$createdAt" }, last90] } };
    }

    // Aggregation Logic for KPI
    let accumulator = { $sum: `$${metric}` };
    if (aggregation === 'average') accumulator = { $avg: `$${metric}` };
    if (aggregation === 'count') accumulator = { $sum: 1 };

    // NEW: Determine Date Format based on group_by
    let dateFormat;
    if (groupBy === 'day') dateFormat = "%Y-%m-%d";
    else if (groupBy === 'week') dateFormat = "%Y-W%V";
    else if (groupBy === 'year') dateFormat = "%Y";
    else dateFormat = "%Y-%m"; // Default month

    // Run the Database Queries in parallel
    const [tableData, kpiResult, pieResult, barResult] = await Promise.all([
      
      // order.find(dateMatch).sort({ createdAt: -1 }).limit(10),
      order.find(dateMatch).sort({ createdAt: -1 }),

      order.aggregate([
        { $match: dateMatch },
        { 
          $group: { 
            _id: null, 
            totalSales: accumulator,
            totalOrders: { $sum: 1 } 
          } 
        }
      ]),

      order.aggregate([
        { $match: dateMatch },
        { 
          $group: { 
            _id: `$${pieField}`, 
            value: { $sum: 1 }   
          } 
        },
        { $sort: { value: -1 } }
      ]),

      // FIXED: Bar/Line/Area Chart Data (Dynamic Group By)
      order.aggregate([
        { $match: dateMatch },
        {
          $group: {
            _id: xAxis === 'createdAt' 
                  ? { $dateToString: { format: dateFormat, date: { $toDate: "$createdAt" } } }
                  : `$${xAxis}`, 
            value: { 
              $sum: { 
                $cond: [ { $isNumber: `$${yAxis}` }, `$${yAxis}`, 0 ] 
              } 
            }
          }
        },
        { $sort: { _id: 1 } }
      ])
    ]); 

    // NEW: Format labels based on group_by type
    const formatLabel = (label) => {
      if (xAxis !== 'createdAt' || !label) return label;

      try {
        if (groupBy === 'day') {
          // "2026-10-27" -> "Oct 27"
          return new Date(label).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
        } 
        else if (groupBy === 'month') {
          // "2026-10" -> "Oct"
          const [year, month] = label.split('-');
          const d = new Date(year, parseInt(month) - 1);
          return d.toLocaleDateString('en-US', { month: 'short' });
        }
        else if (groupBy === 'year') {
          return label; // "2026"
        }
        else if (groupBy === 'week') {
          return label; // "2026-W43"
        }
        return label;
      } catch (e) {
        return label;
      }
    };

    // Send Response
    res.json({
      kpi: {
        totalSales: kpiResult[0]?.totalSales || 0,
        totalOrders: kpiResult[0]?.totalOrders || 0
      },
      table: tableData,
      pieChart: {
        labels: pieResult.map(item => item._id || 'Unknown'),
        values: pieResult.map(item => item.value)
      },
      barChart: {
        labels: barResult.map(item => formatLabel(item._id)),
        values: barResult.map(item => item.value)
      }
    });

  } catch (error) {
    console.error("Dashboard Metrics Error:", error);
    res.status(500).json({ error: 'Failed to fetch chart data' });
  }
};