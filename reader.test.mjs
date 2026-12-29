import test from 'node:test'
import assert from 'node:assert/strict'
import {parse} from './reader.mjs'
test('accepts negative readings and Windows line endings',()=>{
  assert.deepEqual(parse('0,-1.5\r\n\n10,2').points,[{t:0,v:-1.5},{t:10,v:2}])
})
test('skips boot messages, empty fields and reversed timestamps',()=>{
  assert.equal(parse('boot\n1,\n4,5\n2,6\n7,Infinity').errors,4)
})
