$(document).ready(function () {


  // configure table columns
  function createTableColumns() {
    var tableColumns = [
      { 'data': 'displayName', 'title': 'Vendor', 'className': 'displayName', "defaultContent": "" },
      { 'data': 'productName', 'title': 'AI Tool', 'className': 'productName', "defaultContent": "" },
      { 'data': 'toolDescription', 'title': 'Tool Description', 'className': 'toolDescription', "defaultContent": "" },
      { 'data': 'aiTypes', 'title': 'AI Type(s)', 'className': 'aiTypes', "defaultContent": "" }
      
     
    ];
    return tableColumns;
  }

  function filterButtons() {
    $(".form-check-input")
      .click(function (event) {
        var value = $(this).attr('value');
        var columnIndex;

        // Determine which column to search based on the radio button value
        switch (value) {
          case 'Vendor':
            columnIndex = 0;
            break;
          case 'AI Tool':
            columnIndex = 1;
            break;
          case 'AI Types':
            columnIndex = 3;
            break;
          default:
            columnIndex = null;
        }

        // Clear all column searches first
        oTable.columns().search('').draw();

        if (columnIndex !== null) {
          oTable
            .column(columnIndex)
            .search(value)
            .draw();
        }
      });
    }

  // create the table container and object
  $('#googleSheetsDataTable').html('<table cellpadding="0" cellspacing="0" border="0" class="display table" id="data-table-container" style="width:100%"></table>');
  var url = 'https://docs.google.com/spreadsheets/d/1y4_nV85jFc3fqww_VdsPcQlPlozzn5Pf/gviz/tq?tqx=out:csv&sheet=Vendors';
  if (window.location.href.indexOf("accountability-dashboard") > -1) {
    url = 'https://sheets.googleapis.com/v4/spreadsheets/1A_o9Nk-COZl21FqTKgcwhS_EU1wo3reEMvufj3fovWc/values/A:G?key=AIzaSyCmqnBijhOsTPfft3WE6rYAfQ1tERXPoAg';
  }
  //this function creates the datatable and selects configuration options
  var oTable = $('#data-table-container').DataTable({
    responsive: true,
    autoWidth: false, 
    buttons: [],
    pageLength: 100,
    // ensure DataTables allocates a wider width for the Tool Description column (index 2)
    columnDefs: [
      { targets: 0, width: '12%' }, // Vendor
      { targets: 1, width: '28%' }, // AI Tool
      { targets: 2, width: '50%' }, // Tool Description
      { targets: 3, width: '10%' } // AI Types
    ],
    //get the data via AJAX from Google Sheets
    ajax: function (data, callback) {
      fetch(url)
        .then(r => r.text())
        .then(csvText => {
          const parsed = Papa.parse(csvText, { header: true, skipEmptyLines: true });

          // Map CSV headers -> your field names used in createTableColumns()
          const rows = (parsed.data || []).map(row => ({
            displayName: TableDemoUtils.escapeHtml(row['Display Name'] || ''),
            productName: TableDemoUtils.formatLinkedPairs(row['Product Name (with Access Link)']),
            aiTypes: TableDemoUtils.formatBadges(row['AI Type(s)'], {
              'Search Interpretation': 'bg-primary',
              'Recommender': 'bg-success',
              'Generative': 'bg-secondary',
              'Hybrid': 'bg-warning text-dark',
              'Summarization': 'bg-info text-dark',
              'Classification': 'bg-danger'
            }),
            toolDescription: TableDemoUtils.escapeHtml(row['Tool Description'] || ''),
          }));

          callback({ data: rows });
        })
        .catch(err => {
          console.error('CSV fetch/parse error:', err);
          callback({ data: [] });
        });
    },
    //initial order by column 6, the default sort
    'order': [[0, "asc"]],
    dom: 'Bfrtip',
    //use the column definition above to configure the columns
    'columns': createTableColumns(),
    'initComplete': function (settings) {
      filterButtons();
    },
    //this functionruns after each row is created - used here to add CSS classes for styling based on cell content
    'createdRow': function (row, data, dataIndex) {
      $(row).children('.priority').addClass(data.priority);
      $(row).children('.status').addClass(data.status);
      // $(row).children('.COMPLETED').append('<img class="table-icon" src="icons/correct.png">');
      //$(row).children('.NOT').append('<img class="table-icon" src="icons/pending.png">');
      // $(row).children('.IN-PROGRESS').append('<img class="table-icon" src="icons/settings.png">'); 
    }


  });

  $(window).on('load', function () {
    oTable.columns.adjust().responsive.recalc();
  });

});
