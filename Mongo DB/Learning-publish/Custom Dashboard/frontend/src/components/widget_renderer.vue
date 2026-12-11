<template>
  <div class="widget-renderer">
    <div v-if="widget.type === 'kpi'" class="kpi-content">
      <span class="widget-value">
        {{ formatValue(chart_data.kpi.totalSales, widget.data_format || 'currency', widget.precision) }}
      </span>
    </div>
    
    <div v-else-if="widget.type === 'table'" class="table-content">
      <div v-if="filtered_table_data.length === 0" class="empty-table-state">No data</div>
      
      <template v-else>
        <div class="table-wrapper">
          <table class="mini-table" :style="{ fontSize: (widget.font_size || 14) + 'px' }">
            <thead :style="{ backgroundColor: widget.header_bg || '#f9fafb' }">
              <tr>
                <th v-for="col in active_columns" :key="col.value">{{ col.name }}</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="row in paginated_table_data" :key="row._id">
                <td v-for="col in active_columns" :key="col.value">
                  <template v-if="col.value === 'order_id'">ORD-{{ row._id.slice(-4).toUpperCase() }}</template>
                  <template v-else-if="col.value === 'customer_name'">{{ row.first_name }} {{ row.last_name }}</template>
                  <template v-else-if="col.value === 'email_id'">{{ row.email || '-' }}</template>
                  <template v-else-if="col.value === 'order_date'">{{ row.createdAt ? new Date(row.createdAt).toLocaleDateString() : '-' }}</template>
                  <template v-else-if="col.value === 'customer_id'">{{ row._id ? row._id.slice(-6) : '-' }}</template>
                  <template v-else-if="col.value === 'address'">{{ row.address || '-' }}</template>
                  <template v-else-if="col.value === 'total_amount' || col.value === 'unit_price'">{{ formatValue(row[col.value], 'currency', 2) }}</template>
                  <template v-else>{{ row[col.value] || '-' }}</template>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="table-pagination-footer" v-if="total_pages > 1">
          <hlx-pagination
            :total="filtered_table_data.length"
            :background="false"
            :rowsPerPageList="[rows_per_page]"
            @current-page="showPage"
          />
        </div>
      </template>
    </div>

    <div v-else class="chart-content" style="position: relative;">
      <apexchart 
        width="100%" 
        height="100%" 
        :type="widget.type" 
        :options="get_chart_options()" 
        :series="get_chart_series()"
      ></apexchart>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch, computed } from 'vue'
import axios from 'axios'
import apexchart from 'vue3-apexcharts' 

const props=defineProps({
  widget: { type: Object, required: true },
  timeFilter: { type: String, default: 'All time' }
})

const chart_data = ref({ 
  labels: [], 
  values: [], 
  pie_labels: [], 
  pie_values: [], 
  table: [], 
  kpi: { totalSales: 0, totalOrders: 0 } 
})

const current_table_page = ref(1)
const rows_per_page = computed(() => props.widget.table_pagination || 5)

const all_column_definitions = [
  { name: 'Order ID', value: 'order_id' },
  { name: 'Customer ID', value: 'customer_id' },
  { name: 'Customer name', value: 'customer_name' },
  { name: 'Email id', value: 'email_id' },
  { name: 'Address', value: 'address' },
  { name: 'Order date', value: 'order_date' },
  { name: 'Product', value: 'product' },
  { name: 'Created by', value: 'created_by' },
  { name: 'Status', value: 'status' },
  { name: 'Total amount', value: 'total_amount' },
  { name: 'Unit price', value: 'unit_price' },
  { name: 'Quantity', value: 'quantity' }
]

const active_columns = computed(()=>{
  const saved_cols = props.widget.table_columns || ['order_id', 'customer_name', 'product', 'total_amount', 'status'];
  return all_column_definitions.filter(c => saved_cols.includes(c.value));
})

const filtered_table_data = computed(() => {
  let data = [...chart_data.value.table];
  if(props.widget.table_apply_filter){
    data = data.filter(row => row.status === 'Pending');
  }
  data.sort((a, b) => props.widget.table_sort === 'asc' 
    ? new Date(a.createdAt) - new Date(b.createdAt) 
    : new Date(b.createdAt) - new Date(a.createdAt));
  return data;
})

const total_pages = computed(() => {
  return Math.ceil(filtered_table_data.value.length / rows_per_page.value) || 1;
})

const paginated_table_data = computed(() => {
  const limit = rows_per_page.value;
  const start = (current_table_page.value - 1) * limit;
  const end = start + limit;
  return filtered_table_data.value.slice(start, end);
})

const showPage = (pageNumber) => {
  current_table_page.value = pageNumber;
}

watch(() => filtered_table_data.value, () => {
  current_table_page.value = 1;
})

const fetch_data = async () => {
  try {
    const params = {
      time: props.timeFilter,
      metric: props.widget.metric || 'total_amount',
      aggregation: props.widget.aggregation || 'sum',
      x_axis: props.widget.x_axis || 'createdAt',
      y_axis: props.widget.y_axis || 'total_amount',
      chart_data: props.widget.chart_data || 'status',
      group_by: props.widget.group_by || 'month'
    }

    const res = await axios.get('http://localhost:3000/api/charts', { params })
    
    chart_data.value = {
      labels: res.data.barChart?.labels || [],
      values: res.data.barChart?.values || [],
      pie_labels: res.data.pieChart?.labels || [],
      pie_values: (res.data.pieChart?.values || []).map(Number),
      table: res.data.table || [],
      kpi: res.data.kpi || { totalSales: 0, totalOrders: 0 }
    }
  } catch (err) {
    console.error("Failed to load chart data:", err)
  }
}

onMounted(() => fetch_data())

watch(()=>[
  props.widget.metric, 
  props.widget.aggregation, 
  props.timeFilter, 
  props.widget.x_axis, 
  props.widget.y_axis, 
  props.widget.group_by,
  props.widget.chart_data,
  props.widget.chart_color
], () => { fetch_data() }, { deep: true })

const formatValue = (value, format, precision) => {
  if (value === undefined || value === null) return '$ 0.00'
  const p = precision !== undefined ? precision : 2
  const finalFormat = format || 'currency'
  const formattedNumber = Number(value).toLocaleString('en-US', {
    minimumFractionDigits: p,
    maximumFractionDigits: p
  })
  if (finalFormat === 'currency') return '$ ' + formattedNumber
  return formattedNumber
}

const format_axis_name = (axis_string) => {
  if (!axis_string) return '';
  const name_map = {
    'createdAt': 'Created Date',
    'total_amount': 'Total Amount',
    'unit_price': 'Unit Price',
    'customer_name': 'Customer Name',
    'customer_id': 'Customer ID',
    'email_id': 'Email ID',
    'order_date': 'Order Date',
    'created_by': 'Created By',
    'quantity': 'Quantity',
    'product': 'Product',
    'status': 'Status'
  }
  if (name_map[axis_string]) return name_map[axis_string]
  return axis_string.replace(/_/g, ' ').replace(/([A-Z])/g, ' $1').trim().toUpperCase()
}

const get_chart_options = () => {
  const mainColor = props.widget.chart_color || '#54BD95'; 

  const options = {
    chart: { 
      toolbar: { show: false }, 
      fontFamily: 'Open Sans, sans-serif',
      animations: { enabled: false },
      parentHeightOffset: 0 
    },
    colors: [mainColor], 
    stroke: { show: true, curve: 'smooth', width: 2 },
    dataLabels: { enabled: false },
    tooltip: { enabled: true, theme: 'light' },
    grid: { 
      borderColor: '#f3f4f6', 
      strokeDashArray: 4, 
      padding: { top: 10, right: 10, bottom: 0, left: 15 } 
    }
  }

  if (props.widget.type === 'pie') {
    const total = chart_data.value.pie_values.reduce((a, b) => a + b, 0) || 1;
    
    options.colors = [mainColor, '#F5F72A', '#E94B3C', '#449B45']; 
    options.labels = chart_data.value.pie_labels.length > 0 ? chart_data.value.pie_labels : ['No Data'];
    
    options.grid.padding = {
      top: 20, 
      bottom: 20,
      left: 10,
      right: 10
    };

    options.legend = { 
      show: props.widget.show_legend !== undefined ? props.widget.show_legend : true, 
      position: 'right',           
      horizontalAlign: 'center',   
      fontSize: '13px',
      fontFamily: 'Open Sans, sans-serif',
      markers: { radius: 0, size: 8 },
      formatter: (seriesName, opts) => {
        const val = opts.w.globals.series[opts.seriesIndex];
        const percent = ((val / total) * 100).toFixed(0);
        return `${seriesName} (${percent}%)`;
      },
      itemMargin: { vertical: 5 }
    };

    options.dataLabels = {
      enabled: true,
      textAnchor: 'middle',
      style: {
        fontSize: '13px',
        fontFamily: 'Open Sans, sans-serif',
        fontWeight: 'bold',
        colors: ['#333']
      },
      background: { enabled: false },
      dropShadow: { enabled: false },
      formatter: (val) => {
        return Math.round(val) + '%'; 
      }
    };

    options.plotOptions = {
      pie: {
        size: '65%', 
        expandOnClick: false,
        dataLabels: {
          offset: 25, 
          minAngleToShowLabel: 5
        }
      }
    };

    options.stroke = { 
      show: true, 
      width: 2, 
      colors: ['#ffffff'] 
    };
    
    options.fill = { type: 'solid' };
  } 
  else if (props.widget.type === 'scatter') {
    options.stroke = { width: 0 }; 
    options.markers = { size: 6, colors: [mainColor], strokeColors: '#fff', strokeWidth: 1, hover: { size: 8 } };
    
    options.xaxis = { 
      type: 'numeric',
      position: 'bottom',
      offsetX: 10, 
      title: { text: format_axis_name(props.widget.x_axis) || 'X-Axis' },
      labels: { 
        style: { fontSize: '11px', fontFamily: 'Open Sans, sans-serif' },
        rotate: 0,
        rotateAlways: false,
        hideOverlappingLabels: true,
        showDuplicates: false,
        trim: true,
        formatter: (value) => {
          if (props.widget.x_axis === 'total_amount' || props.widget.x_axis === 'unit_price') {
            return formatValue(value, 'currency', 0);
          }
          return Math.round(value);
        }
      },
      tickAmount: 10,
      axisBorder: { show: true, color: '#e5e7eb' },
      axisTicks: { show: true, color: '#e5e7eb' }
    };
    
    options.yaxis = {
      title: { text: format_axis_name(props.widget.y_axis) || 'Y-Axis' },
      offsetX: -10, 
      axisBorder: { show: true, color: '#e5e7eb' },
      axisTicks: { show: true, color: '#e5e7eb' },
      labels: { 
        style: { fontSize: '11px', fontFamily: 'Open Sans, sans-serif' },
        formatter: (val) => {
          if (props.widget.y_axis === 'total_amount' || props.widget.y_axis === 'unit_price') {
            return formatValue(val, 'currency', 0);
          }
          return Math.round(val);
        }
      }
    };
  } 
  else {
    options.plotOptions = { bar: { borderRadius: 0, columnWidth: '60%' } };
    options.markers = { size: 5, colors: [mainColor], strokeColors: '#fff', strokeWidth: 2, hover: { size: 7 } };

    options.xaxis = { 
      categories: chart_data.value.labels.length > 0 ? chart_data.value.labels : ['No Data'],
      title: { text: format_axis_name(props.widget.x_axis) || 'X-Axis' },
      labels: { 
        rotate: 0,
        rotateAlways: false,
        trim: false,
        maxHeight: 60,
        style: { fontSize: '11px', fontFamily: 'Open Sans, sans-serif' },
        formatter: (val) => {
          if (val === undefined || val === null) return '';
          
          let formatted_val = String(val);
          if (props.widget.x_axis === 'total_amount' || props.widget.x_axis === 'unit_price') {
             if (!isNaN(Number(formatted_val))) {
                 formatted_val = formatValue(formatted_val, 'currency', 0);
             }
          }

          const words = formatted_val.split(' ');
          let lines = [];
          let currentLine = '';
          words.forEach(word => {
            if ((currentLine + ' ' + word).trim().length > 15) {
              lines.push(currentLine.trim());
              currentLine = word;
            } else {
              currentLine = (currentLine + ' ' + word).trim();
            }
          });
          if (currentLine) lines.push(currentLine);
          return lines; 
        }
      },
      axisBorder: { show: true, color: '#e5e7eb' },
      axisTicks: { show: true, color: '#e5e7eb' }
    };

    options.yaxis = {
      title: { text: format_axis_name(props.widget.y_axis) || 'Y-Axis' },
      axisBorder: { show: true, color: '#e5e7eb' },
      axisTicks: { show: true, color: '#e5e7eb' },
      labels: {
        style: { fontSize: '11px', fontFamily: 'Open Sans, sans-serif' },
        formatter: (val) => {
          if (props.widget.y_axis === 'total_amount' || props.widget.y_axis === 'unit_price') {
            return formatValue(val, 'currency', 0);
          }
          return Math.round(val);
        }
      }
    };
    options.grid.padding.bottom = 0; 
    if (props.widget.type === 'area') {
      options.fill = { type: 'gradient', gradient: { shadeIntensity: 1, opacityFrom: 0.4, opacityTo: 0.05, stops: [0, 100] } };
    }
  }
  return options
}

const get_chart_series=()=>{
  if (props.widget.type === 'pie'){
    return chart_data.value.pie_values.length > 0 ? chart_data.value.pie_values : [0];
  }
  if(props.widget.type === 'scatter'){
    return [{ name: 'Data', data: chart_data.value.values.map((val, index) => [index + 1, val || 0]) }];
  }

  return [{ name: 'Total', data: chart_data.value.values.length > 0 ? chart_data.value.values : [0] }];
}
</script>

<style scoped>
.widget-renderer { width: 100%; height: 100%; display: flex; flex-direction: column; overflow: hidden; }
.chart-content { width: 100%; height: 100%; padding: 0; }

.kpi-content { 
  display: flex; 
  align-items: center; 
  justify-content: flex-start; 
  width: 100%; 
  height: 100%; 
}

.widget-value { font-family: 'Open Sans', sans-serif; font-size: 28px; font-weight: 600; color: #111827; }
.table-content { width: 100%; height: 100%; display: flex; flex-direction: column; padding: 0; position: relative; overflow: hidden; }
.table-wrapper { flex: 1; overflow: auto; }
.mini-table { width: 100%; border-collapse: separate; border-spacing: 0; font-family: 'Open Sans', sans-serif; }
.mini-table thead { position: sticky; top: 0; z-index: 10; }
.mini-table th { background-color: #f9fafb; padding: 10px 8px; text-align: left; border-bottom: 1px solid #e5e7eb; color: #374151; font-weight: 600; white-space: nowrap; }
.mini-table td { padding: 10px 8px; border-bottom: 1px solid #f3f4f6; color: #4b5563; background-color: #ffffff; }
.empty-table-state { display: flex; align-items: center; justify-content: center; width: 100%; height: 100%; color: #9ca3af; font-family: 'Open Sans', sans-serif; font-size: 14px; }
.table-pagination-footer { display: flex; justify-content: flex-end; align-items: center; padding: 8px 10px; border-top: 1px solid #f3f4f6; background: white; flex-shrink: 0; }
</style>