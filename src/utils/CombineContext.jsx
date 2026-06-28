export default function combineContext(...providers) {
    return ({ children }) => {
        return providers.reduceRight((accumlator, Currentprovider) => {
            return <Currentprovider>{accumlator}</Currentprovider>
        }, children)
    }
}
