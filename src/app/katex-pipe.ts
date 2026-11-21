import { Pipe, PipeTransform } from '@angular/core';
import * as katex from 'katex';

// basically, breaks the text in lines and processes each of them
// -> necessary due to mix of normal text and KaTeX formulas

@Pipe({
  name: 'katex',
  standalone: true
})

export class KatexPipe implements PipeTransform {
  transform(value: string): string {
    if (!value) return '';

    const lines = value.split('\n');
    
    const processedLines = lines.map(line => {
      if (line.trim() === '') return '<br>';

      // block case
      let processedLine = line.replace(/\$\$(.*?)\$\$/g, (match, formula) => {
        try {
          return `<div class="katex-block">${katex.renderToString(formula, { displayMode: true, throwOnError: false })}</div>`;
        } catch (e) { return match; }
      });

      // inline case
      processedLine = processedLine.replace(/\$(.*?)\$/g, (match, formula) => {
        try {
          return katex.renderToString(formula, { displayMode: false, throwOnError: false });
        } catch (e) { return match; }
      });

      return processedLine;
    });

    // joins everything with line-breaks
    return processedLines.join('<br>');
  }
}