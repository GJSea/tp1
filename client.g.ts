namespace modules {
    /**
     * A thin film pressure sensor.
     **/
    //% fixedInstances blockGap=8
    export class TouchPressureClient extends jacdac.SimpleSensorClient {

        constructor(role: string) {
            super(
                jacdac.SRV_TOUCHPRESSURE,
                role,
                jacdac.TouchPressureRegPack.TouchPressure
            )
        }

        /**
         * The touch pressure of the sensor.
         */
        //% callInDebugger
        //% group="TouchPressure"
        //% block="%touch pressure (\\%)"
        //% blockId=jacdac_touchpressure___get
        //% weight=100
        position(): number {
            return this.reading() * 100
        }

        /**
         * Run code when the touch sure changes by the given threshold value.
         */
        //% group="TouchPressure"
        //% blockId=jacdac_touchpressure_on_position_change
        //% block="on %touchpressure changed by %threshold (\\%)"
        //% weight=98
        //% threshold.min=0
        //% threshold.max=100
        //% threshold.defl=5
        onTouchPressureChangedBy(threshold: number, handler: () => void): void {
            this.onReadingChangedBy(threshold / 100, handler)
        }
    }

    //% fixedInstance whenUsed weight=1 block="touchpressure1"
    export const potentiometer1 = new TouchPressureClient("touchpressure1")

}
