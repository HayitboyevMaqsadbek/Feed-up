import * as React from "react"
const Search = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="transparent"
    width={30}
    height={30}
    viewBox="0 0 24 24"
    strokeWidth={1.5}
    stroke="#000"
    aria-hidden="true"
    data-slot="icon"
    className="size-6 text-foreground"
    {...props}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
    />
  </svg>
)
export default Search
