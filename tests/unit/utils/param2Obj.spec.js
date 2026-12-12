import { getQueryObject, param, param2Obj } from '@/utils/index.js'
describe('Utils:param2Obj', () => {
  const url = 'https://github.com/PanJiaChen/vue-element-admin?name=bill&age=29&sex=1&field=dGVzdA==&key=%E6%B5%8B%E8%AF%95'

  it('param2Obj test', () => {
    expect(param2Obj(url)).toEqual({
      name: 'bill',
      age: '29',
      sex: '1',
      field: window.btoa('test'),
      key: '测试'
    })
  })

  it('round-trips filters with escaped separators', () => {
    const filters = { 'A&B': 'C++ = 测试', ref: '?a=b&d=#', empty: '' }
    expect(param2Obj('/list?' + param(filters))).toEqual(filters)
  })

  it('handles fragments, repeated filters and malformed escapes', () => {
    expect(param2Obj('/list?name=old&name=a+b&bad=%ZZ&ok=x=y#panel')).toEqual({
      name: 'a b', bad: '%ZZ', ok: 'x=y'
    })
    expect(param2Obj('/list#section?not=a')).toEqual({})
    expect(param2Obj('/list')).toEqual({})
  })

  it('reads hash-mode route filters without losing question marks inside values', () => {
    expect(getQueryObject('q=C%2B%2B')).toEqual({ q: 'C++' })
    expect(getQueryObject('/#/items?q=what?&language=C%2B%2B')).toEqual({ q: 'what?', language: 'C++' })
  })
})
