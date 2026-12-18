/*
Copyright (C) 2023-2026 QuantumNous

This program is free software: you can redistribute it and/or modify
it under the terms of the GNU Affero General Public License as
published by the Free Software Foundation, either version 3 of the
License, or (at your option) any later version.

This program is distributed in the hope that it will be useful,
but WITHOUT ANY WARRANTY; without even the implied warranty of
MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
GNU Affero General Public License for more details.

You should have received a copy of the GNU Affero General Public License
along with this program. If not, see <https://www.gnu.org/licenses/>.

For commercial licensing, please contact support@quantumnous.com
*/
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'

import { expect, it } from 'vitest'

it('loads one anonymous HomeONE navigation widget for TokenONE at startup', () => {
  const html = readFileSync(
    resolve(import.meta.dirname, '../../../index.html'),
    'utf8'
  )
  const page = new DOMParser().parseFromString(html, 'text/html')
  const widgets = page.querySelectorAll<HTMLScriptElement>(
    'script[src="https://home.agentone.work/widget.js"]'
  )

  expect(widgets).toHaveLength(1)
  expect(widgets[0].dataset.app).toBe('tokenone')
  expect(widgets[0].crossOrigin).toBe('anonymous')
  expect(widgets[0].hasAttribute('async')).toBe(true)
  expect(widgets[0].type).toBe('')
})
