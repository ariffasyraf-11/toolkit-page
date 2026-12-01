import { describe, expect, it } from 'vitest';
import { formatJson, parseCsv, csvToJson } from '../../src/lib/data';
describe('data utilities',()=>{
  it('formats, minifies and rejects malformed JSON',()=>{
    expect(formatJson('{"a":1}',2)).toBe('{\n  "a": 1\n}');
    expect(formatJson(' [1, 2] ',null)).toBe('[1,2]');
    expect(()=>formatJson('{')).toThrow();
  });
  it('parses quoted cells, BOM, newlines and leading zeros',()=>{
    const table=parseCsv('\uFEFFid,name\r\n001,"A, B"\r\n002,"C\nD"');
    expect(table.rows).toEqual([['001','A, B'],['002','C\nD']]);
    expect(JSON.parse(csvToJson(table))[0]).toEqual({id:'001',name:'A, B'});
  });
  it('supports delimiter selection and rejects malformed rows or headers',()=>{
    expect(parseCsv('a;b\n1;2',';').rows).toEqual([['1','2']]);
    expect(()=>parseCsv('a,a\n1,2',',')).toThrow(/Duplicate/);
    expect(()=>parseCsv('a,b\n1',',')).toThrow(/wrong number/);
    expect(()=>parseCsv('a,b\n"unclosed,2',',')).toThrow();
  });
});
