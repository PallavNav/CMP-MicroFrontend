import React from "react";
import TableFooter from "@material-ui/core/TableFooter";
import TableRow from "@material-ui/core/TableRow";
import TablePagination from "@material-ui/core/TablePagination";


interface IProps {
  count:any
  rowsPerPage:any
  page:any
  changePage:any
  changeRowsPerPage:any
  paginationHandler:any
}

const Pagination = (props:IProps) =>{
 const {count,rowsPerPage,page,changePage,changeRowsPerPage, paginationHandler} = props;
  const generateStartRowIndex = (page:any, rowsPerPage:any, count:any) => {
    return page === 0
      ? page
      : rowsPerPage >= count
      ? 0
      : rowsPerPage * page + 1;
  };

  return (
    <TableFooter>
      <TableRow>
        <TablePagination
          count={count}
          rowsPerPage={rowsPerPage}
          page={page}
          rowsPerPageOptions={[]}
          onPageChange={( e:any, page:any) => {
            paginationHandler(
              page,
              rowsPerPage,
              generateStartRowIndex(page, rowsPerPage, count)
            );
            changePage(page);
          }}
          onRowsPerPageChange={(event) => {
            paginationHandler(
              page,
              event.target.value,
              generateStartRowIndex(page, event.target.value, count)
            );
            changeRowsPerPage(event.target.value);
          }}
        />
      </TableRow>
    </TableFooter>
  );
};

export default Pagination