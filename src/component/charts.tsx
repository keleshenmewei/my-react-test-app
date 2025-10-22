import { useEffect, useRef, useState } from 'react';
import { Chart } from '@antv/g2';
import { Card, Radio } from 'antd';




const DualChart = (
  props: any
) => {
  const { data1 = [], data2 = [], addressNum, dayNum, energyType, name, num1, num2, num3, num4 } = props.chartData
  const [needChartData, setNeedChartData] = useState<any>(data1)
  const [buttonVal, setButtonVal] = useState('val1')
  const chartRef = useRef<HTMLDivElement>(null);
  const chartInstance = useRef<Chart>(null);

  useEffect(() => {
    // console.log(needChartData,'needChartData')
    if (!chartRef.current) return;

    // 销毁旧图表
    if (chartInstance.current) {
      chartInstance.current.destroy();
    }

    // 创建新图表
    const chart = new Chart({
      container: chartRef.current,
      autoFit: true,
    });
    // 配置X轴，移除标题
    chart.axis('x', {
      title: null,
      tick: false,
      labelFilter: (datum: any, index: any) => {
        if (index == 0) {
          return true
        } else {
          return index % 4 === 0;
        }
      }
    });
    chart.axis('y', {
      tick: false,
    });
    chart.data(needChartData);
    // 第一个柱状图 (str2)
    chart
      .interval()
      .encode('x', 'str1')
      .encode('y', 'str2')
      .encode('color', () => 'str2')
      .encode('series', () => 'str2')
      .axis('y', { title: null })
      .scale('y', { nice: true })

    // 第二个柱状图 (str3) - 使用右侧Y轴
    chart
      .interval()
      .encode('x', 'str1')
      .encode('y', 'str3')
      .encode('color', () => 'str3')
      .encode('series', () => 'str3')
      .scale('y', { key: '2' })
      .axis('y', { position: 'right', grid: null, title: null })

    // 第一条折线 (str5)
    chart
      .line()
      .encode('x', 'str1')
      .encode('y', 'str5')
      .encode('color', () => 'str5')
      .scale('series', { independent: true })

    // 第二条折线 (str4) - 使用右侧Y轴
    chart
      .line()
      .encode('x', 'str1')
      .encode('y', 'str4')
      .encode('color', () => 'str4')
      .scale('y', { key: '2' })
      .scale('series', { independent: true })
    chart.render();
    chartInstance.current = chart;

    // 清理函数
    return () => {
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }
    };
  }, [needChartData]);

  return <div>
    <Card style={{ width: 450, height: 300, }}>
      {/* 标题栏 */}
      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', textAlign: 'center' }}>
          <div style={{ color: '#e4eaf0', marginRight: 10, fontSize: 20 }}>{name}</div>
          <div style={{ paddingTop: 10, color: '#e4eaf0' }}>{dayNum.toFixed(0)}天</div>
        </div>
        <div style={{ display: 'flex', paddingTop: 10 }}>
          <div style={{ color: '#e4eaf0' }}>{num1.toFixed(2)}</div>
          <div style={{ color: num2.includes('-') ? '#22c55e' : '#ef4444' }}>（{num2}）</div>
        </div>
        <div style={{ display: 'flex', paddingTop: 10 }}>
          <div style={{ color: '#a21caf' }}>{num3.toFixed(2)}</div>
          <div style={{ color: num4.includes('-') ? '#22c55e' : '#ef4444' }}>（{num4}）</div>
        </div>

      </div>
      <div style={{ display: 'flex' }}>
        <Radio.Group value={buttonVal} onChange={(e) => {
          e.target.value == 'val1' ? setNeedChartData(data1) : setNeedChartData(data2)
          setButtonVal(e.target.value)
        }}>
          <Radio.Button value="val1">val1</Radio.Button>
          <Radio.Button value="val2">val2</Radio.Button>
        </Radio.Group>
      </div>

      <div ref={chartRef} style={{ width: 400, height: 180 }} />
    </Card>
  </div>
};

export default DualChart;