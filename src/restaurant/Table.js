import React from 'react'
import './Table.css'
function Table() {
  return (
    <div>
      <table className='sd'>
        <tr>
            <th>Name</th>
            <th>Address</th>
            <th>Phone no</th>
        </tr>
        <tr>
            <td>Dilaka</td>
            <td>xyz</td>
            <td>9888888888</td>

        </tr>
        <tr>
            <td>Jothi</td>
            <td>xxx</td>
            <td>9888678909</td>

        </tr>
      </table>
    </div>
  )
}

export default Table
