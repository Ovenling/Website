---
title: "Inputs, data, and HTTP API"
description: "Add controls to Preview and load data from files or web requests."
order: 10
navigation:
  section: reference
  label: "Inputs and data"
---

## Parameterize an existing composition

Give each field in `inputs` a type and a default value. Preview uses the type to choose a control and passes the value to `setup`. The [chapter number example](/layercake/docs/reusable-compositions/) shows how to use an integer input in a title.

## Bring in external data

Load or parse text, JSON, YAML, TOML, or CSV with `Layercake.data`. For more control over requests or to inspect a response, use `Layercake.http`. Fetch the data in `setup` so every frame can reuse it.

## Data, inputs, and utility helpers

<details id="api-InputLabelOptions"><summary><code>InputLabelOptions</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>title?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>description?</code></th><td><code>string</code></td></tr>
</tbody></table>
</details>

<details id="api-InputOptions"><summary><code>InputOptions&lt;T&gt;</code></summary>
<p>Extends <code><a href="#api-InputLabelOptions">InputLabelOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>default?</code></th><td><code>T</code></td></tr>
<tr><th scope="row"><code>optional?</code></th><td><code>boolean</code></td></tr>
</tbody></table>
</details>

<details id="api-InputDescriptor"><summary><code>InputDescriptor</code></summary>
<p>Extends <code><a href="#api-InputOptions">InputOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>__layercake_input</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>min?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>max?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>min_length?</code></th><td><code>integer</code></td></tr>
<tr><th scope="row"><code>max_length?</code></th><td><code>integer</code></td></tr>
<tr><th scope="row"><code>fields?</code></th><td><code>table&lt;string, <a href="#api-InputDescriptor">InputDescriptor</a>&gt;</code></td></tr>
<tr><th scope="row"><code>items?</code></th><td><code><a href="#api-InputDescriptor">InputDescriptor</a>|table&lt;string, <a href="#api-InputDescriptor">InputDescriptor</a>&gt;</code></td></tr>
<tr><th scope="row"><code>choices?</code></th><td><code>(string|number|boolean)[]</code></td></tr>
</tbody></table>
</details>

<details id="api-StringInputOptions"><summary><code>StringInputOptions</code></summary>
<p>Extends <code><a href="#api-InputOptions">InputOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>min_length?</code></th><td><code>integer</code></td></tr>
<tr><th scope="row"><code>max_length?</code></th><td><code>integer</code></td></tr>
</tbody></table>
</details>

<details id="api-NumberInputOptions"><summary><code>NumberInputOptions</code></summary>
<p>Extends <code><a href="#api-InputOptions">InputOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>min?</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>max?</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-SliderInputOptions"><summary><code>SliderInputOptions</code></summary>
<p>Extends <code><a href="#api-NumberInputOptions">NumberInputOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>min</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>max</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-RangeSliderInputOptions"><summary><code>RangeSliderInputOptions</code></summary>
<p>Extends <code><a href="#api-InputOptions">InputOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>min</code></th><td><code>number</code></td></tr>
<tr><th scope="row"><code>max</code></th><td><code>number</code></td></tr>
</tbody></table>
</details>

<details id="api-EnumInputOptions"><summary><code>EnumInputOptions</code></summary>
<p>Extends <code><a href="#api-InputOptions">InputOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>choices</code></th><td><code>(string|number|boolean)[]</code></td></tr>
</tbody></table>
</details>

<details id="api-ObjectInputOptions"><summary><code>ObjectInputOptions</code></summary>
<p>Extends <code><a href="#api-InputOptions">InputOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>fields</code></th><td><code>table&lt;string, <a href="#api-InputDescriptor">InputDescriptor</a>&gt;</code></td></tr>
</tbody></table>
</details>

<details id="api-GroupInputOptions"><summary><code>GroupInputOptions</code></summary>
<p>Extends <code><a href="#api-InputOptions">InputOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>items</code></th><td><code>table&lt;string, <a href="#api-InputDescriptor">InputDescriptor</a>&gt;</code></td></tr>
</tbody></table>
</details>

<details id="api-ArrayInputOptions"><summary><code>ArrayInputOptions</code></summary>
<p>Extends <code><a href="#api-InputOptions">InputOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>items</code></th><td><code><a href="#api-InputDescriptor">InputDescriptor</a></code></td></tr>
<tr><th scope="row"><code>min_length?</code></th><td><code>integer</code></td></tr>
<tr><th scope="row"><code>max_length?</code></th><td><code>integer</code></td></tr>
</tbody></table>
</details>

<details id="api-FileInputOptions"><summary><code>FileInputOptions</code></summary>
<p>Extends <code><a href="#api-StringInputOptions">StringInputOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>kind?</code></th><td><code>&#x27;image&#x27;|&#x27;video&#x27;|&#x27;audio&#x27;|&#x27;font&#x27;|&#x27;file&#x27;</code></td></tr>
</tbody></table>
</details>

<details id="api-Inputs"><summary><code>Inputs</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>string</code></th><td><code>fun(options?: <a href="#api-StringInputOptions">StringInputOptions</a>): <a href="#api-InputDescriptor">InputDescriptor</a></code></td></tr>
<tr><th scope="row"><code>number</code></th><td><code>fun(options?: <a href="#api-NumberInputOptions">NumberInputOptions</a>): <a href="#api-InputDescriptor">InputDescriptor</a></code></td></tr>
<tr><th scope="row"><code>integer</code></th><td><code>fun(options?: <a href="#api-NumberInputOptions">NumberInputOptions</a>): <a href="#api-InputDescriptor">InputDescriptor</a></code></td></tr>
<tr><th scope="row"><code>boolean</code></th><td><code>fun(options?: <a href="#api-InputOptions">InputOptions</a>&lt;boolean&gt;): <a href="#api-InputDescriptor">InputDescriptor</a></code></td></tr>
<tr><th scope="row"><code>enum</code></th><td><code>fun(options: <a href="#api-EnumInputOptions">EnumInputOptions</a>): <a href="#api-InputDescriptor">InputDescriptor</a></code></td></tr>
<tr><th scope="row"><code>color</code></th><td><code>fun(options?: <a href="#api-StringInputOptions">StringInputOptions</a>): <a href="#api-InputDescriptor">InputDescriptor</a></code></td></tr>
<tr><th scope="row"><code>image</code></th><td><code>fun(options?: <a href="#api-FileInputOptions">FileInputOptions</a>): <a href="#api-InputDescriptor">InputDescriptor</a></code></td></tr>
<tr><th scope="row"><code>video</code></th><td><code>fun(options?: <a href="#api-FileInputOptions">FileInputOptions</a>): <a href="#api-InputDescriptor">InputDescriptor</a></code></td></tr>
<tr><th scope="row"><code>audio</code></th><td><code>fun(options?: <a href="#api-FileInputOptions">FileInputOptions</a>): <a href="#api-InputDescriptor">InputDescriptor</a></code></td></tr>
<tr><th scope="row"><code>font</code></th><td><code>fun(options?: <a href="#api-FileInputOptions">FileInputOptions</a>): <a href="#api-InputDescriptor">InputDescriptor</a></code></td></tr>
<tr><th scope="row"><code>file</code></th><td><code>fun(options?: <a href="#api-FileInputOptions">FileInputOptions</a>): <a href="#api-InputDescriptor">InputDescriptor</a></code></td></tr>
<tr><th scope="row"><code>object</code></th><td><code>fun(options: <a href="#api-ObjectInputOptions">ObjectInputOptions</a>): <a href="#api-InputDescriptor">InputDescriptor</a></code></td></tr>
<tr><th scope="row"><code>array</code></th><td><code>fun(options: <a href="#api-ArrayInputOptions">ArrayInputOptions</a>): <a href="#api-InputDescriptor">InputDescriptor</a></code></td></tr>
<tr><th scope="row"><code>group</code></th><td><code>fun(options: <a href="#api-GroupInputOptions">GroupInputOptions</a>): <a href="#api-InputDescriptor">InputDescriptor</a></code></td></tr>
<tr><th scope="row"><code>separator</code></th><td><code>fun(options?: <a href="#api-InputLabelOptions">InputLabelOptions</a>): <a href="#api-InputDescriptor">InputDescriptor</a></code></td></tr>
<tr><th scope="row"><code>integer_slider</code></th><td><code>fun(options: <a href="#api-SliderInputOptions">SliderInputOptions</a>): <a href="#api-InputDescriptor">InputDescriptor</a></code></td></tr>
<tr><th scope="row"><code>number_slider</code></th><td><code>fun(options: <a href="#api-SliderInputOptions">SliderInputOptions</a>): <a href="#api-InputDescriptor">InputDescriptor</a></code></td></tr>
<tr><th scope="row"><code>integer_range_slider</code></th><td><code>fun(options: <a href="#api-RangeSliderInputOptions">RangeSliderInputOptions</a>): <a href="#api-InputDescriptor">InputDescriptor</a></code></td></tr>
<tr><th scope="row"><code>number_range_slider</code></th><td><code>fun(options: <a href="#api-RangeSliderInputOptions">RangeSliderInputOptions</a>): <a href="#api-InputDescriptor">InputDescriptor</a></code></td></tr>
</tbody></table>
</details>

<details id="api-HttpOptions"><summary><code>HttpOptions</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>url?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>method?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>headers?</code></th><td><code>table&lt;string, string&gt;</code></td></tr>
<tr><th scope="row"><code>query?</code></th><td><code>table&lt;string, string|number|boolean&gt;</code></td></tr>
<tr><th scope="row"><code>body?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>timeout_ms?</code></th><td><code>integer</code></td></tr>
<tr><th scope="row"><code>max_bytes?</code></th><td><code>integer</code></td></tr>
<tr><th scope="row"><code>follow_redirects?</code></th><td><code>boolean</code></td></tr>
</tbody></table>
</details>

<details id="api-HttpRequestOptions"><summary><code>HttpRequestOptions</code></summary>
<p>Extends <code><a href="#api-HttpOptions">HttpOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>url</code></th><td><code>string</code></td></tr>
</tbody></table>
</details>

<details id="api-HttpHeader"><summary><code>HttpHeader</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>name</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>value</code></th><td><code>string</code></td></tr>
</tbody></table>
</details>

<details id="api-HttpResponse"><summary><code>HttpResponse</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>status</code></th><td><code>integer</code></td></tr>
<tr><th scope="row"><code>reason</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>url</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>ok</code></th><td><code>boolean</code></td></tr>
<tr><th scope="row"><code>body</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>headers</code></th><td><code>table&lt;string, string&gt;</code></td></tr>
<tr><th scope="row"><code>raw_headers</code></th><td><code><a href="#api-HttpHeader">HttpHeader</a>[]</code></td></tr>
</tbody></table>
</details>

<details id="api-HttpRequest"><summary><code>HttpRequest</code></summary>
<ul>
<li>Callable <code>fun(options: <a href="#api-HttpRequestOptions">HttpRequestOptions</a>): <a href="#api-HttpResponse">HttpResponse</a></code></li>
<li>Callable <code>fun(url: string, options?: <a href="#api-HttpOptions">HttpOptions</a>): <a href="#api-HttpResponse">HttpResponse</a></code></li>
<li>Callable <code>fun(url: string, body: string, options?: <a href="#api-HttpOptions">HttpOptions</a>): <a href="#api-HttpResponse">HttpResponse</a></code></li>
</ul>
</details>

<details id="api-Http"><summary><code>Http</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>request</code></th><td><code><a href="#api-HttpRequest">HttpRequest</a></code></td></tr>
<tr><th scope="row"><code>get</code></th><td><code><a href="#api-HttpRequest">HttpRequest</a></code></td></tr>
<tr><th scope="row"><code>post</code></th><td><code><a href="#api-HttpRequest">HttpRequest</a></code></td></tr>
<tr><th scope="row"><code>put</code></th><td><code><a href="#api-HttpRequest">HttpRequest</a></code></td></tr>
<tr><th scope="row"><code>patch</code></th><td><code><a href="#api-HttpRequest">HttpRequest</a></code></td></tr>
<tr><th scope="row"><code>delete</code></th><td><code><a href="#api-HttpRequest">HttpRequest</a></code></td></tr>
<tr><th scope="row"><code>head</code></th><td><code><a href="#api-HttpRequest">HttpRequest</a></code></td></tr>
</tbody></table>
</details>

<details id="api-DataNull"><summary><code>DataNull</code></summary>
<p>A special value that represents null in the data you load.</p>
</details>

<details id="api-DataValue"><summary><code>DataValue</code></summary>
<p><code>string|number|boolean|<a href="#api-DataNull">DataNull</a>|<a href="#api-DataObject">DataObject</a>|<a href="#api-DataArray">DataArray</a></code></p>
</details>

<details id="api-DataObject"><summary><code>DataObject</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>[string]</code></th><td><code><a href="#api-DataValue">DataValue</a></code></td></tr>
</tbody></table>
</details>

<details id="api-DataArray"><summary><code>DataArray</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>[integer]</code></th><td><code><a href="#api-DataValue">DataValue</a></code></td></tr>
</tbody></table>
</details>

<details id="api-CsvOptions"><summary><code>CsvOptions</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>columns?</code></th><td><code>table&lt;string, integer&gt;</code></td></tr>
<tr><th scope="row"><code>skip_first_row?</code></th><td><code>boolean</code></td></tr>
</tbody></table>
</details>

<details id="api-DataFormat"><summary><code>DataFormat</code></summary>
<p><code>&#x27;text&#x27;|&#x27;txt&#x27;|&#x27;json&#x27;|&#x27;yaml&#x27;|&#x27;yml&#x27;|&#x27;toml&#x27;|&#x27;csv&#x27;</code></p>
</details>

<details id="api-DataLoadOptions"><summary><code>DataLoadOptions</code></summary>
<p>Extends <code><a href="#api-CsvOptions">CsvOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>src?</code></th><td><code>string</code></td></tr>
<tr><th scope="row"><code>type?</code></th><td><code><a href="#api-DataFormat">DataFormat</a></code></td></tr>
<tr><th scope="row"><code>format?</code></th><td><code><a href="#api-DataFormat">DataFormat</a></code></td></tr>
<tr><th scope="row"><code>max_bytes?</code></th><td><code>integer</code></td></tr>
<tr><th scope="row"><code>timeout_ms?</code></th><td><code>integer</code></td></tr>
<tr><th scope="row"><code>headers?</code></th><td><code>table&lt;string, string&gt;</code></td></tr>
</tbody></table>
</details>

<details id="api-DataLoadRequest"><summary><code>DataLoadRequest</code></summary>
<p>Extends <code><a href="#api-DataLoadOptions">DataLoadOptions</a></code>.</p>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>src</code></th><td><code>string</code></td></tr>
</tbody></table>
</details>

<details id="api-DataLoader"><summary><code>DataLoader</code></summary>
<ul>
<li>Callable <code>fun(options: <a href="#api-DataLoadRequest">DataLoadRequest</a>): <a href="#api-DataValue">DataValue</a></code></li>
<li>Callable <code>fun(source: string, format?: <a href="#api-DataFormat">DataFormat</a>|<a href="#api-DataLoadOptions">DataLoadOptions</a>): <a href="#api-DataValue">DataValue</a></code></li>
</ul>
</details>

<details id="api-Data"><summary><code>Data</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>null</code></th><td><code><a href="#api-DataNull">DataNull</a></code></td></tr>
<tr><th scope="row"><code>array</code></th><td><code>fun(): <a href="#api-DataArray">DataArray</a></code></td></tr>
<tr><th scope="row"><code>load</code></th><td><code><a href="#api-DataLoader">DataLoader</a></code></td></tr>
<tr><th scope="row"><code>from_json</code></th><td><code>fun(source: string): <a href="#api-DataValue">DataValue</a></code></td></tr>
<tr><th scope="row"><code>from_yaml</code></th><td><code>fun(source: string): <a href="#api-DataValue">DataValue</a></code></td></tr>
<tr><th scope="row"><code>from_toml</code></th><td><code>fun(source: string): <a href="#api-DataValue">DataValue</a></code></td></tr>
<tr><th scope="row"><code>from_csv</code></th><td><code>fun(source: string, options?: <a href="#api-CsvOptions">CsvOptions</a>): <a href="#api-DataArray">DataArray</a></code></td></tr>
<tr><th scope="row"><code>to_json</code></th><td><code>fun(data: <a href="#api-DataValue">DataValue</a>): string</code></td></tr>
<tr><th scope="row"><code>to_yaml</code></th><td><code>fun(data: <a href="#api-DataValue">DataValue</a>): string</code></td></tr>
<tr><th scope="row"><code>to_toml</code></th><td><code>fun(data: <a href="#api-DataValue">DataValue</a>): string</code></td></tr>
<tr><th scope="row"><code>to_csv</code></th><td><code>fun(data: <a href="#api-DataValue">DataValue</a>): string</code></td></tr>
</tbody></table>
</details>

<details id="api-Utilities"><summary><code>Utilities</code></summary>
<table><thead><tr><th scope="col">Field or method</th><th scope="col">Type or signature</th></tr></thead><tbody>
<tr><th scope="row"><code>truthy</code></th><td><code>fun(value: unknown): boolean</code></td></tr>
<tr><th scope="row"><code>slice</code></th><td><code>fun&lt;T&gt;(array: T[], first: integer, last?: integer|false): T[]</code></td></tr>
</tbody></table>
</details>
