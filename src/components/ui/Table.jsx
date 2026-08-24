// Tiny wrapper around .table-simple that adds the responsive horizontal-scroll
// shell. Use this for any data table that needs to render on a phone.
//
//   <Table>
//     <thead>…</thead>
//     <tbody>…</tbody>
//   </Table>
//
// The scroll wrapper is also where a future "card on mobile" treatment would
// hook in — for now we ship horizontal scroll, which is enough to stop the
// table from blowing out the page.
export default function Table({ children, className = '' }) {
  return (
    <div className="table-scroll">
      <table className={'table-simple' + (className ? ' ' + className : '')}>
        {children}
      </table>
    </div>
  );
}
