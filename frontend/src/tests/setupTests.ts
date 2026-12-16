import {afterEach} from 'vitest'
import {cleanup} from '@testing-library/react'
import '@testing-library/jest-dom/vitest'                   // extends `expect`, declared once here vs in every test that uses it.

// With globals off, cleanup() must be run manually after every test to remove leftover renders and duplicates.
afterEach(() => {
    cleanup()
})