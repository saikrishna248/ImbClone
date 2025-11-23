import React from 'react'

function Paging({prepageNo,nextpageNo,pageNo}) {
    return (
        <div className="w-full flex items-center justify-center my-8 bg-gray-100 py-3">
            <div onClick={prepageNo} className="mx-4" aria-label="Previous"><i className="fa-solid fa-arrow-left" /></div>
            <div className="mx-4 font-bold">{pageNo}</div>
            <div onClick={nextpageNo} className="mx-4" aria-label="Next"><i className="fa-solid fa-arrow-right" /></div>
        </div>
    )
}

export default Paging
